const banco = require('../../Config/banco');

// Os dois tipos possuem a mesma representação no restante da aplicação.
const consulta = `SELECT * FROM (
  SELECT id_pessoal AS id, 'pessoal' AS tipo, nome_pessoal AS nome,
    email_pessoal AS email, senha_pessoal AS senha_hash, ROLE AS papel,
    NULL AS empresa, NULL AS cargo FROM Pessoal
  UNION ALL
  SELECT id_corp, 'corporativo', nome_corp, email_corp, senha_corp, ROLE,
    empresa, cargo FROM Corporativo
) AS contas`;

exports.buscarPorEmail = async email => {
  const [rows] = await banco.conectar().execute(consulta + ' WHERE email = ? LIMIT 2', [email]);
  return rows.length === 1 ? rows[0] : null;
};

exports.buscarPorId = async ({ id, tipo }) => {
  const [rows] = await banco.conectar().execute(consulta + ' WHERE id = ? AND tipo = ?', [id, tipo]);
  return rows[0] || null;
};

exports.criar = async dados => {
  const connection = await banco.conectar().getConnection();
  let locked = false;
  try {
    // Serializa cadastros para impedir o mesmo e-mail nas duas tabelas,
    // inclusive quando duas requisições chegam simultaneamente.
    const [[lock]] = await connection.query("SELECT GET_LOCK(CONCAT(DATABASE(), ':cadastro'), 5) AS adquirido");
    if (lock.adquirido !== 1) throw new Error('Cadastro ocupado');
    locked = true;
    await connection.beginTransaction();
    const [existentes] = await connection.execute(consulta + ' WHERE email = ? LIMIT 1', [dados.email]);
    if (existentes.length) {
      const error = new Error('Cadastro duplicado');
      error.code = 'ER_DUP_ENTRY';
      throw error;
    }
    let result;
    if (dados.tipo === 'pessoal') {
      [result] = await connection.execute(
        "INSERT INTO Pessoal (nome_pessoal, email_pessoal, senha_pessoal, ROLE) VALUES (?, ?, ?, 'user')",
        [dados.nome, dados.email, dados.hash]
      );
    } else {
      [result] = await connection.execute(
        "INSERT INTO Corporativo (nome_corp, email_corp, senha_corp, cargo, empresa, ROLE) VALUES (?, ?, ?, ?, ?, 'user')",
        [dados.nome, dados.email, dados.hash, dados.cargo, dados.empresa]
      );
    }
    await connection.commit();
    return { id: result.insertId, tipo: dados.tipo };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    try {
      if (locked) await connection.query("SELECT RELEASE_LOCK(CONCAT(DATABASE(), ':cadastro'))");
    } finally { connection.release(); }
  }
};
