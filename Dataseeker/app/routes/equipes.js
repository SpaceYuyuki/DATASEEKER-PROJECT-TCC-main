const { exigirConta } = require('../middlewares/autenticacao');
const equipes = require('../infra/equipes');

module.exports = app => {
  app.get('/auth/equipes', exigirConta, async (req, res, next) => {
    const termo = req.query.q;

    if (typeof termo !== 'string' || termo.trim().length > 100) {
      return res.status(400).json({
        mensagem: 'Informe uma busca de até 100 caracteres.'
      });
    }

    try {
      const resultados = termo.trim()
        ? await equipes.buscar(termo.trim(), req.conta)
        : [];

      res.json({ equipes: resultados });
    } catch (error) {
      next(error);
    }
  });
};