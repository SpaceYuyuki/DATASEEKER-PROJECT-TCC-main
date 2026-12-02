const express = require('express');
const path = require('node:path');
const load = require('express-load');
const helmet = require('helmet');
const configurarSessao = require('./sessao');
const { exigirConta } = require('../app/middlewares/autenticacao');
const root = path.resolve(__dirname, '..');

module.exports = function createApp(options = {}) {
  const app = express();
  app.disable('x-powered-by');
  if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);
  // A Home atual possui scripts e estilos inline; CSP será ajustada com sua extração.
  app.use(helmet({ contentSecurityPolicy: false, strictTransportSecurity: process.env.NODE_ENV === 'production' }));
  app.locals.origin = options.origin || process.env.APP_ORIGIN || 'http://localhost:3000';
  app.locals.contas = options.contas || require('../app/infra/contas');
  configurarSessao(app, options);
  app.set('view engine', 'ejs');
  app.set('views', path.join(root, 'app/views'));
  load('routes', { cwd: path.join(root, 'app') }).then('infra').into(app);

  app.use('/static', express.static(path.join(root, 'static')));
  app.use('/assets', express.static(path.join(root, 'assets')));
  app.use('/app/views/components', express.static(path.join(root, 'app/views/components')));

  // Publica explicitamente apenas os arquivos de entrada. Todo o restante exige sessão.
  const publico = (prefix, folder, arquivos) => {
    for (const arquivo of arquivos) app.get(prefix + '/' + arquivo, (req, res) => res.sendFile(path.join(root, folder, arquivo)));
    app.use(prefix, exigirConta, express.static(path.join(root, folder)));
  };
  publico('/app/views/projetos', 'app/views/projetos', ['home.html', 'cadastro.html', 'pessoal.html', 'corporativo.html']);
  // CSS/imagens públicas não contêm dados de contas.
  const recursosPublicos = express.static(path.join(root, 'Website/Pages'));
  app.use('/Website/Pages', (req, res, next) => {
    if (/\.(css|js|png|jpe?g|svg|webp|ico)$/i.test(req.path)) {
      return recursosPublicos(req, res, next);
    }
    next();
  });
  publico('/Website/Pages', 'Website/Pages', [
    'Home1/app/index.html', 'Login/app/index.html',
    'Cadastro/app/index.html', 'Cadastro/app/pessoal.html', 'Cadastro/app/corporativo.html'
  ]);
  app.get('/', (req, res) => res.redirect('/app/views/projetos/home.html'));
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.type === 'entity.parse.failed' ? 400 : error.type === 'entity.too.large' ? 413 : 503;
    res.set('Cache-Control', 'no-store');
    res.status(status).json({ mensagem: status === 400 ? 'Envie um JSON válido.' : status === 413 ? 'Dados enviados muito grandes.' : 'Serviço indisponível. Tente novamente mais tarde.' });
  });
  return app;
};
