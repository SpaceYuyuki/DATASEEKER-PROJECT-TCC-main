const { test } = require('node:test');
const assert = require('node:assert/strict');
const session = require('express-session');
const createApp = require('../Config/express');
const { cliente, escutar } = require('./auth-helper.cjs');
test('páginas públicas e caminhos privados diretos/antigos', async () => {
  const app = createApp({ store: new session.MemoryStore(), secret: 'segredo-exclusivo-de-teste-com-32-caracteres', contas: { buscarPorId: async () => null } });
  const { server, origin } = await escutar(app);
  const c = cliente(origin);
  try {
    assert.equal((await c.request('/login?cadastro=ok')).headers.get('location'), '/Website/Pages/Login/app/index.html?cadastro=ok');
    for (const url of ['/app/views/projetos/home.html', '/app/views/projetos/cadastro.html', '/app/views/projetos/pessoal.html', '/app/views/projetos/corporativo.html', '/Website/Pages/Login/app/index.html', '/static/auth.css', '/app/views/components/auth-api.js']) {
      assert.equal((await c.request(url)).status, 200, url);
    }
    for (const url of ['/app/views/projetos/dashboard.html', '/app/views/projetos/equipe.html', '/app/views/projetos/equipe-detalhes.html', '/app/views/projetos/perfil.html', '/Website/Pages/Dashboard/app/index.html', '/Website/Pages/Dashboard/app/dashboard-pbi.html', '/Website/Pages/Perfil/app/index.html', '/Website/Pages/Dashboard/app/', '/app/views/projetos/%64ashboard.html', '/Website/Pages/Dashboard/app/INDEX.HTML']) {
      const response = await c.request(url);
      assert.equal(response.status, 302, url);
      assert.equal(response.headers.get('location'), '/login', url);
    }
    for (const url of ['/.env', '/database.sql', '/Config/banco.js', '/package.json']) assert.equal((await c.request(url)).status, 404, url);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
