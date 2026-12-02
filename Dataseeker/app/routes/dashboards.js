const { exigirConta } = require('../middlewares/autenticacao');
const dashboards = require('../infra/dashboards');

module.exports = app => {
  app.get('/auth/dashboards', exigirConta, async (req, res, next) => {
    const termo = req.query.q;
    if (typeof termo !== 'string' || termo.trim().length > 100) {
      return res.status(400).json({ mensagem: 'Informe uma busca de até 100 caracteres.' });
    }
    try {
      res.json({ dashboards: termo.trim() ? await dashboards.buscar(termo.trim(), req.conta) : [] });
    } catch (error) { next(error); }
  });
};
