const { test } = require('node:test');
const assert = require('node:assert/strict');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const createApp = require('../Config/express');
const { cliente, escutar } = require('./auth-helper.cjs');

test('cadastro, sessão, CSRF, logout, limites e falhas', async () => {
  const registros = [];
  let indisponivel = false;
  const contas = {
    async buscarPorEmail(email) {
      if (indisponivel) throw new Error('segredo-banco');
      return registros.find(conta => conta.email === email);
    },
    async buscarPorId({ id, tipo }) { return registros.find(conta => conta.id === id && conta.tipo === tipo); },
    async criar(dados) {
      if (registros.some(conta => conta.email === dados.email)) throw Object.assign(new Error(), { code: 'ER_DUP_ENTRY' });
      registros.push({ ...dados, senha_hash: dados.hash, id: registros.length + 1 });
    }
  };
  const store = new session.MemoryStore();
  const app = createApp({ store, contas, secret: 'segredo-exclusivo-de-teste-com-32-caracteres' });
  const { server, origin } = await escutar(app);
  const c = cliente(origin);
  const dados = { tipo: 'pessoal', nome: 'Pessoa teste', email: 'teste@example.invalid', senha: 'Senha-teste-123!', confirmacao: 'Senha-teste-123!' };
  try {
    assert.equal((await c.request('/auth/eu')).status, 401);
    assert.equal((await c.request('/auth/cadastro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })).status, 403);
    await c.post('/auth/cadastro', { ...dados, confirmacao: 'errada' }, 400);
    await c.post('/auth/cadastro', dados, 201);
    assert.notEqual(registros[0].senha_hash, dados.senha);
    assert.ok(await bcrypt.compare(dados.senha, registros[0].senha_hash));
    await c.post('/auth/cadastro', dados, 409);
    await c.post('/auth/login', { login: dados.email, senha: dados.senha }, 403, { Origin: 'https://site-externo.invalid' });
    await c.post('/auth/login', { login: dados.email, senha: 'incorreta' }, 401);
    const antes = c.cookie;
    const success = await c.post('/auth/login', { login: dados.email, senha: dados.senha }, 200);
    assert.notEqual(c.cookie, antes, 'Regenera o ID da sessão');
    assert.match(success.headers.get('set-cookie'), /HttpOnly/);
    assert.match(success.headers.get('set-cookie'), /SameSite=Lax/);
    const outro = cliente(origin);
    outro.cookie = antes;
    assert.equal((await outro.request('/auth/eu')).status, 401);
    assert.equal((await c.request('/app/views/projetos/dashboard.html')).status, 200);
    const eu = await (await c.request('/auth/eu?id=999')).json();
    assert.equal(eu.conta.email, dados.email);
    assert.equal(eu.conta.senha_hash, undefined);
    const segunda = { ...registros[0], tipo: 'corporativo', email: 'outra@example.invalid', papel: 'admin' };
    registros.push(segunda);
    await c.post('/auth/login', { login: segunda.email, senha: dados.senha }, 200);
    const menu = await (await c.request('/auth/eu')).json();
    assert.equal(menu.contas.length, 2, 'O login comum também mantém as contas autenticadas');
    assert.equal(menu.contas.find(item => item.atual).papel, 'admin');
    await c.post('/auth/alternar', { tipo: 'pessoal', id: 999 }, 403);
    await c.post('/auth/alternar', { tipo: 'pessoal', id: registros[0].id }, 200);
    assert.equal((await (await c.request('/auth/eu')).json()).conta.email, dados.email);
    const cookieValido = c.cookie;
    await c.post('/auth/logout', {}, 200);
    c.cookie = cookieValido;
    assert.equal((await c.request('/auth/eu')).status, 401, 'Logout revoga o ID no servidor');

    await c.post('/auth/login', { login: dados.email, senha: dados.senha }, 200);
    app.locals.sessionAbsoluteMs = -1;
    assert.equal((await c.request('/auth/eu')).status, 401, 'Limite absoluto da sessão');
    app.locals.sessionAbsoluteMs = 8 * 60 * 60 * 1000;
    await c.post('/auth/login', { login: dados.email, senha: dados.senha }, 200);
    const sessoes = await new Promise((resolve, reject) => store.all((error, rows) => error ? reject(error) : resolve(rows)));
    const [id, vencida] = Object.entries(sessoes).find(([, sessao]) => sessao.conta);
    vencida.cookie.expires = new Date(Date.now() - 1000);
    await new Promise((resolve, reject) => store.set(id, vencida, error => error ? reject(error) : resolve()));
    assert.equal((await c.request('/auth/eu')).status, 401, 'Cookie/sessão inativa expirada é recusada');
    indisponivel = true;
    const falha = await c.post('/auth/login', { login: dados.email, senha: dados.senha }, 503);
    assert.equal((await falha.text()).includes('segredo-banco'), false);
    indisponivel = false;
    let bloqueou = false;
    for (let i = 0; i < 12; i++) {
      const token = await (await c.request('/auth/csrf')).json();
      const response = await c.request('/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token.token }, body: JSON.stringify({ login: dados.email, senha: 'errada' }) });
      if (response.status === 429) { assert.ok(response.headers.get('retry-after')); bloqueou = true; break; }
      assert.equal(response.status, 401);
    }
    assert.ok(bloqueou);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
