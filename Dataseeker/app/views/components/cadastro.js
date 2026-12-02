const valor = id => document.getElementById(id)?.value || '';

prepararFormularioAuth({
  seletor: '#cadastro-form', url: '/auth/cadastro', carregando: 'Criando conta...',
  validar: () => valor('senha') === valor('confirmacao') ? '' : 'As senhas não conferem.',
  dados: () => ({
    tipo: document.querySelector('#cadastro-form').dataset.tipo,
    nome: valor('nome') || valor('responsavel'),
    email: valor('email'), senha: valor('senha'), confirmacao: valor('confirmacao'),
    empresa: valor('empresa'), cargo: valor('cargo')
  })
});
