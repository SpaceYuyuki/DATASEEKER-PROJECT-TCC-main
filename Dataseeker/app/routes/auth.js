const express = require('express');
const { rateLimit } = require('express-rate-limit');
const controller = require('../controllers/auth');
const auth = require('../middlewares/autenticacao');

module.exports = app => {
  const limite = (limit, skipSuccessfulRequests = false) => rateLimit({
    windowMs: 15 * 60 * 1000, limit, skipSuccessfulRequests,
    standardHeaders: 'draft-8', legacyHeaders: false,
    message: { mensagem: 'Muitas tentativas. Aguarde 15 minutos e tente novamente.' }
  });
  app.use('/auth', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
  app.get('/auth/csrf', limite(100), auth.csrfToken);
  const json = express.json({ limit: '4kb' });
  const formato = (req, res, next) => req.is('application/json')
    ? next() : res.status(415).json({ mensagem: 'Envie os dados no formato JSON.' });
  app.post('/auth/login', limite(10, true), formato, json, auth.validarCsrf, controller.login);
  app.post('/auth/cadastro', limite(5), formato, json, auth.validarCsrf, controller.cadastrar);
  app.get('/auth/eu', auth.exigirConta, controller.eu);
  app.post('/auth/alternar', formato, json, auth.validarCsrf, auth.exigirConta, controller.alternar);
  app.post('/auth/logout', limite(30), formato, json, auth.validarCsrf, controller.sair);
};
