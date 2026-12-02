const bcrypt = require('bcryptjs');
const { randomBytes } = require('node:crypto');
// Mesmo custo de comparação quando o e-mail não existe, sem conta fictícia.
const hashAusente = bcrypt.hashSync(randomBytes(32).toString('hex'), 12);
const emailValido = email => typeof email === 'string' && email.trim().length <= 100 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
const senhaValida = senha => typeof senha === 'string' && senha.length > 0 && Buffer.byteLength(senha, 'utf8') <= 72;

exports.login = async (req, res, next) => {
  const { login: email, senha } = req.body || {};
  if (!emailValido(email) || !senhaValida(senha)) {
    return res.status(400).json({ mensagem: 'Informe e-mail e senha válidos (senha de até 72 bytes).' });
  }
  try {
    const conta = await req.app.locals.contas.buscarPorEmail(email.trim().toLowerCase());
    const hash = typeof conta?.senha_hash === 'string' ? conta.senha_hash : hashAusente;
    const confere = await bcrypt.compare(senha, hash);
    if (!conta || !confere) return res.status(401).json({ mensagem: 'E-mail ou senha incorretos.' });
    const agora = Date.now();
    const manter = req.session.conta &&
      agora - req.session.inicio < req.app.locals.sessionAbsoluteMs;
    const inicio = manter ? req.session.inicio : agora;
    const contas = manter ? (req.session.contas || [req.session.conta]) : [];
    // Troca o identificador para impedir reutilizar uma sessão anterior ao login.
    await new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
    req.session.conta = { id: conta.id, tipo: conta.tipo };
    req.session.inicio = inicio;
    req.session.contas = contas.filter(item => item.tipo !== conta.tipo || item.id !== conta.id);
    req.session.contas.push(req.session.conta);
    await new Promise((resolve, reject) => req.session.save(error => error ? reject(error) : resolve()));
    res.json({ mensagem: 'Login realizado.', destino: '/dashboard' });
  } catch (error) { next(error); }
};

exports.cadastrar = async (req, res, next) => {
  const { tipo, nome, email, senha, confirmacao, empresa, cargo } = req.body || {};
  const texto = (valor, limite) => typeof valor === 'string' && valor.trim().length > 0 && valor.trim().length <= limite;
  if (!['pessoal', 'corporativo'].includes(tipo) || !texto(nome, 50) ||
      !emailValido(email) || !senhaValida(senha) || senha.length < 8 || senha !== confirmacao ||
      (tipo === 'corporativo' && (!texto(empresa, 200) || !texto(cargo, 20)))) {
    return res.status(400).json({ mensagem: 'Confira os campos e a confirmação da senha (mínimo de 8 caracteres, máximo de 72 bytes).' });
  }
  try {
    const hash = await bcrypt.hash(senha, 12);
    await req.app.locals.contas.criar({ tipo, nome: nome.trim(), email: email.trim().toLowerCase(), hash,
      empresa: empresa?.trim(), cargo: cargo?.trim() });
    // O cadastro leva ao login: não cria sessão automaticamente.
    res.status(201).json({ mensagem: 'Conta criada. Entre com seu e-mail e senha.', destino: '/login?cadastro=ok' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ mensagem: 'Já existe um cadastro com esse e-mail ou empresa.' });
    next(error);
  }
};

exports.eu = async (req, res, next) => {
  try {
    const { id, tipo, nome, email, empresa, cargo, papel } = req.conta;
    const contas = [];
    for (const item of req.session.contas || [req.session.conta]) {
      const atual = item.id === id && item.tipo === tipo;
      const registro = atual ? req.conta : await req.app.locals.contas.buscarPorId(item);
      if (registro) {
        contas.push({ ...item, nome: registro.nome, email: registro.email, papel: registro.papel, atual });
      }
    }
    res.json({ conta: { id, tipo, nome, email, empresa, cargo, papel }, contas });
  } catch (error) { next(error); }
};

exports.alternar = async (req, res, next) => {
  const item = (req.session.contas || [req.session.conta]).find(conta =>
    conta.id === req.body.id && conta.tipo === req.body.tipo);
  try {
    if (!item || !await req.app.locals.contas.buscarPorId(item)) {
      return res.status(403).json({ mensagem: 'Conta indisponível nesta sessão.' });
    }
    req.session.conta = item;
    res.json({ destino: '/dashboard' });
  } catch (error) { next(error); }
};

exports.sair = (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error);
    res.clearCookie('dataseeker.sid', req.app.locals.cookieOptions);
    res.json({ mensagem: 'Você saiu da conta.', destino: '/login' });
  });
};
