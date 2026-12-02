const banco = require('../../Config/banco');

exports.buscar = async (termo, conta) => {
  if (!conta || !['pessoal', 'corporativo'].includes(conta.tipo) ||
      !Number.isSafeInteger(conta.id) || conta.id < 1) {
    throw new Error('Conta inválida para pesquisar equipes.');
  }

  const coluna = conta.tipo === 'pessoal'
    ? 'id_pessoal'
    : 'id_corp';

  const [equipes] = await banco.conectar().execute(
    `SELECT e.id_equipe AS id, e.nome_equipe AS nome
     FROM Equipe e
     WHERE LOCATE(?, e.nome_equipe) > 0
       AND EXISTS (
         SELECT 1
         FROM Equipe_Membros em
         WHERE em.id_equipe = e.id_equipe
           AND em.${coluna} = ?
       )
     ORDER BY e.nome_equipe, e.id_equipe
     LIMIT 20`,
    [termo, conta.id]
  );

  return equipes;
};