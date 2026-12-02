const { randomBytes, timingSafeEqual } = require('node:crypto');

exports.csrfToken = (req, res) => {
  req.session.csrf ||= randomBytes(32).toString('hex');
  res.json({ token: req.session.csrf });
};

exports.validarCsrf = (req, res, next) => {
  const recebido = req.get('X-CSRF-Token') || '';
  const esperado = req.session.csrf || '';
  const origem = req.get('Origin');
  const origemPermitida = req.app.locals.origin;
  if ((origem && origem !== origemPermitida) || !esperado ||
      Buffer.byteLength(recebido) !== Buffer.byteLength(esperado) ||
      !timingSafeEqual(Buffer.from(recebido), Buffer.from(esperado))) {
    return res.status(403).json({ mensagem: 'A página expirou. Atualize e tente novamente.' });
  }
  next();
};

exports.exigirConta = async (req, res, next) => {
  const identidade = req.session.conta;
  try {
    const expirada = !identidade || Date.now() - req.session.inicio >= req.app.locals.sessionAbsoluteMs;
    const conta = expirada ? null : await req.app.locals.contas.buscarPorId(identidade);
    if (!conta) {
      await new Promise((resolve, reject) => req.session.destroy(error => error ? reject(error) : resolve()));
      res.clearCookie('dataseeker.sid', req.app.locals.cookieOptions);
      return req.originalUrl.startsWith('/auth/')
        ? res.status(401).json({ mensagem: 'Entre novamente para continuar.' })
        : res.redirect('/login');
    }
    req.conta = conta;
    res.set('Cache-Control', 'no-store');
    next();
  } catch (error) { next(error); }
};
