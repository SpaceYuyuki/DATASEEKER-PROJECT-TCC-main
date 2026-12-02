const formulario = document.querySelector('#login-form');
const senha = document.querySelector('#senha');
const mostrarSenha = document.querySelector('#mostrar-senha');
const mensagem = document.querySelector('#login-status');
const entrar = formulario.querySelector('[type="submit"]');

mostrarSenha.addEventListener('click', () => {
  const visivel = senha.type === 'password';
  senha.type = visivel ? 'text' : 'password';
  mostrarSenha.setAttribute('aria-pressed', String(visivel));
  mostrarSenha.setAttribute('aria-label', visivel ? 'Ocultar senha' : 'Mostrar senha');
});

// Apenas interação visual. A futura autenticação deve ser integrada aqui.
// Não lê, envia ou armazena credenciais e não simula uma sessão válida.
formulario.addEventListener('submit', (event) => {
  event.preventDefault();
  mensagem.textContent = 'O login ainda não está disponível. Para explorar a plataforma, use Acessar Dashboard (demo).';
});

formulario.addEventListener('input', () => {
  mensagem.textContent = '';
});

// Habilita os controles apenas depois de registrar as interações.
mostrarSenha.disabled = false;
entrar.disabled = false;
