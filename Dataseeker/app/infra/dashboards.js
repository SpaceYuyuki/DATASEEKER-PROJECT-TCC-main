const banco = require('../../Config/banco');

// Adaptador provisório para registros de dashboard; nunca inclui metas comuns.
// Substituir esta consulta pelo catálogo autorizado quando ele for implementado.
exports.buscar = async termo => {
  const [rows] = await banco.conectar().execute(
    `SELECT id_meta AS id, mes_meta AS nome FROM Metas
     WHERE ROLE = 'Dashboard' AND id_projeto = 0
       AND LOCATE(?, mes_meta) > 0 ORDER BY mes_meta, id_meta LIMIT 20`,
    [termo]
  );
  return rows;
};
