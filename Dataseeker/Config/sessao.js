const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const banco = require('./banco');

module.exports = function configurarSessao(app, options = {}) {
  const production = process.env.NODE_ENV === 'production';
  const secret = options.secret || process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error('Configure SESSION_SECRET com pelo menos 32 caracteres.');
  if (production && !process.env.APP_ORIGIN?.startsWith('https://')) {
    throw new Error('Em produção, configure APP_ORIGIN com HTTPS.');
  }
  const store = options.store || new MySQLStore({
    schema: { tableName: 'dataseeker_sessions' },
    expiration: 30 * 60 * 1000,
    checkExpirationInterval: 5 * 60 * 1000
  }, banco.conectar());
  app.locals.sessionStore = store;
  app.locals.sessionReady = store.onReady ? store.onReady() : Promise.resolve();
  // Falha de inicialização nunca vira sessão em memória como fallback.
  app.locals.sessionReady.catch(() => console.error('Não foi possível preparar o armazenamento de sessões.'));
  app.locals.sessionAbsoluteMs = options.absoluteMs || 8 * 60 * 60 * 1000;
  app.locals.cookieOptions = { path: '/', httpOnly: true, sameSite: 'lax', secure: production };
  app.use(session({
    name: 'dataseeker.sid', secret, store,
    resave: false, saveUninitialized: false, rolling: true,
    cookie: { ...app.locals.cookieOptions, maxAge: options.idleMs || 30 * 60 * 1000 }
  }));
};
