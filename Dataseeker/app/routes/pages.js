module.exports = function registerRoutes(app) {
  const { exigirConta } = require('../middlewares/autenticacao');

  const destinations = {
    '/login': '/Website/Pages/Login/app/index.html',
    '/cadastro': '/app/views/projetos/cadastro.html',
    
    
    '/perfil': '/app/views/projetos/perfil.html'
  };



  for (const [route, destination] of Object.entries(destinations)) {
    app.get(route, (req, res) => {
      const aviso = route === '/login' && req.query.cadastro === 'ok' ? '?cadastro=ok' : '';
      res.redirect(destination + aviso);
    });
  }

  //Início das rotas que exigem aut e incorporação do EJS;

  app.get('/dashboard', exigirConta, (req, res) => {
    res.render('projetos/dashboard', {
      nome: req.conta.nome
    });
  });

  app.get('/app/views/projetos/dashboard.html', (req, res) => {
    res.redirect('/dashboard');
  });

  //rota para metas

  app.get ('/metas', exigirConta, (req, res) => {
    res.render('projetos/meta', {
      nome: req.conta.nome
    });
  });

  app.get('/app/views/projetos/meta.html', (req, res) => {
    res.redirect('/metas');
  });
  
  //rota para equipe

  app.get('/equipe', exigirConta, (req, res) => {
    res.render ('projetos/equipe', {
      nome: req.conta.nome
    });
  });

  app.get('/app/views/projetos/equipe.html', (req, res) => {
    res.redirect('/equipe');
  });

};
