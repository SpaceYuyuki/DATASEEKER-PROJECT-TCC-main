const banco = require('../../Config/banco');

exports.buscar = async (termo, conta) => {
  if (!conta || !['pessoal', 'corporativo'].includes(conta.tipo) ||
      !Number.isSafeInteger(conta.id) || conta.id < 1) {
    throw new Error('Conta inválida para pesquisar metas.');
  }

  const coluna = conta.tipo === 'pessoal' ? 'id_pessoal' : 'id_corp';

  const [metas] = await banco.conectar().execute(
    `SELECT m.id_meta AS id, m.nome_meta AS nome, m.id_dashboard
     FROM Metas m
     INNER JOIN Dashboard d ON d.id_dashboard = m.id_dashboard
     WHERE LOCATE(?, m.nome_meta) > 0
       AND (
         d.${coluna} = ?
         OR EXISTS (
           SELECT 1
           FROM Equipe_Membros em
           WHERE em.id_equipe = d.id_equipe
             AND em.${coluna} = ?
         )
       )
     ORDER BY m.nome_meta, m.id_meta
     LIMIT 20`,
    [termo, conta.id, conta.id]
  );

  return metas;
};