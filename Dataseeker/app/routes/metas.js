const { exigirConta } = require('../middlewares/autenticacao');
const metas = require('../infra/metas');

module.exports = app => {
  app.get('/auth/metas', exigirConta, async (req, res, next) => {
    const termo = req.query.q;

    if (typeof termo !== 'string' || termo.trim().length > 100) {
      return res.status(400).json({
        mensagem: 'Informe uma busca de até 100 caracteres.'
      });
    }

    try {
      const resultados = termo.trim()
        ? await metas.buscar(termo.trim(), req.conta)
        : [];

      res.json({ metas: resultados });
    } catch (error) {
      next(error);
    }
  });
};