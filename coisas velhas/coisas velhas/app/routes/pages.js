module.exports = function registerRoutes(app) {
  const destinations = {
    '/login': 'Login',
    '/cadastro': 'Cadastro',
    '/dashboard': 'Dashboard',
    '/metas': 'Metas',
    '/equipe': 'Equipe',
    '/perfil': 'Perfil'
  };

  for (const [route, section] of Object.entries(destinations)) {
    app.get(route, (req, res) => {
      res.redirect(`/Website/Pages/${section}/app/index.html`);
    });
  }
};
