const { test } = require('node:test');
const assert = require('node:assert/strict');
const bcrypt = require('bcryptjs');
const { randomUUID } = require('node:crypto');
const createApp = require('../Config/express');
const banco = require('../Config/banco');
const contas = require('../app/infra/contas');
const { cliente, escutar } = require('./auth-helper.cjs');

test('fluxo completo com contas e sessões reais no MySQL; limpeza dos registros próprios', async () => {
  const app = createApp();
  const { server, origin } = await escutar(app);
  const pool = banco.conectar();
  const c = cliente(origin);
  const suffix = randomUUID();
  const pessoal = { tipo: 'pessoal', nome: 'Teste automatizado', email: 'p-' + suffix + '@example.invalid', senha: 'Senha-teste-123!', confirmacao: 'Senha-teste-123!' };
  const corporativo = { ...pessoal, tipo: 'corporativo', email: 'c-' + suffix + '@example.invalid', empresa: 'Teste ' + suffix, cargo: 'Diretor(a)' };
  const duplicado = 'd-' + suffix + '@example.invalid';
  const emails = [pessoal.email, corporativo.email, duplicado];
  try {
    await c.post('/auth/cadastro', { ...pessoal, ROLE: 'admin' }, 201);
    await c.post('/auth/cadastro', corporativo, 201);
    const registro = await contas.buscarPorEmail(pessoal.email);
    assert.ok(await bcrypt.compare(pessoal.senha, registro.senha_hash));
    assert.equal(registro.papel, 'user');
    await c.post('/auth/cadastro', { ...corporativo, email: pessoal.email }, 409);
    // Concorrência entre os dois tipos deve produzir exatamente uma conta.
    const hash = await bcrypt.hash(pessoal.senha, 12);
    const concorrencia = await Promise.allSettled([
      contas.criar({ ...pessoal, email: duplicado, hash }),
      contas.criar({ ...corporativo, email: duplicado, empresa: 'Concorrente ' + suffix, hash })
    ]);
    assert.equal(concorrencia.filter(result => result.status === 'fulfilled').length, 1);
    for (const dados of [pessoal, corporativo]) {
      await c.post('/auth/login', { login: dados.email, senha: dados.senha }, 200);
      const me = await (await c.request('/auth/eu')).json();
      assert.equal(me.conta.email, dados.email);
      assert.equal(me.conta.senha_hash, undefined);
      assert.equal((await c.request('/app/views/projetos/dashboard.html')).status, 200);
      // Nova instância da aplicação recupera a sessão pelo mesmo armazenamento MySQL.
      const app2 = createApp();
      const segunda = await escutar(app2);
      try {
        const retomada = cliente(segunda.origin);
        retomada.cookie = c.cookie;
        assert.equal((await retomada.request('/auth/eu')).status, 200);
      } finally { await new Promise(resolve => segunda.server.close(resolve)); await app2.locals.sessionStore.close(); }
      const antigo = c.cookie;
      await c.post('/auth/logout', {}, 200);
      c.cookie = antigo;
      assert.equal((await c.request('/auth/eu')).status, 401);
    }
  } finally {
    await new Promise(resolve => server.close(resolve));
    // Apenas os e-mails aleatórios deste teste; nenhum registro preexistente.
    for (const email of emails) {
      await pool.execute('DELETE FROM Pessoal WHERE email_pessoal = ?', [email]);
      await pool.execute('DELETE FROM Corporativo WHERE email_corp = ?', [email]);
    }
    // Sessões de pré-login sem conta expiram automaticamente; sessões autenticadas foram revogadas pelo logout.
    await app.locals.sessionStore.close();
    await pool.end();
  }
});
