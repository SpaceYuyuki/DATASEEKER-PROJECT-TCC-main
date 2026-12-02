const assert = require('node:assert/strict');

exports.cliente = function cliente(origin) {
  let cookie = '';
  return {
    get cookie() { return cookie; },
    set cookie(value) { cookie = value; },
    async request(url, options = {}) {
      const response = await fetch(origin + url, {
        redirect: 'manual', ...options,
        headers: { ...(cookie ? { Cookie: cookie } : {}), ...options.headers }
      });
      const novo = response.headers.get('set-cookie');
      if (novo) cookie = novo.split(';')[0];
      return response;
    },
    async post(url, data, status, headers = {}) {
      const csrf = await this.request('/auth/csrf');
      assert.equal(csrf.status, 200);
      const { token } = await csrf.json();
      const response = await this.request(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token, ...headers },
        body: JSON.stringify(data)
      });
      assert.equal(response.status, status, await response.clone().text());
      return response;
    }
  };
};
exports.escutar = async app => {
  await app.locals.sessionReady;
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  return { server, origin: 'http://127.0.0.1:' + server.address().port };
};
