const adicionar = new URLSearchParams(location.search).get('adicionar') === '1';
if (adicionar) document.querySelector('#page-title').textContent = 'Adicionar uma conta';

prepararFormularioAuth({
  seletor: '#login-form', url: '/auth/login', carregando: 'Entrando...',
  dados: () => ({
    login: document.querySelector('#login').value.trim(),
    senha: document.querySelector('#senha').value
  })
});

if (new URLSearchParams(location.search).get('cadastro') === 'ok') {
  document.querySelector('#login-status').textContent = 'Conta criada. Entre com seu e-mail e senha.';
}
