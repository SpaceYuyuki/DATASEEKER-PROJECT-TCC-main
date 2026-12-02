// Compartilhado por Login, Cadastro e Sair. O token protege pedidos que alteram estado.
window.enviarAuth = async function enviarAuth(url, dados) {
  if (location.protocol === 'file:') throw new Error('Abra o projeto pelo servidor em http://localhost:3000.');
  const tokenResponse = await fetch('/auth/csrf', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
  if (!tokenResponse.ok) throw new Error('Não foi possível iniciar a operação. Tente novamente.');
  const { token } = await tokenResponse.json();
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
    body: JSON.stringify(dados), signal: AbortSignal.timeout(15000)
  });
  const resultado = await response.json();
  if (!response.ok) throw new Error(resultado.mensagem || 'Não foi possível concluir a operação.');
  return resultado;
};

// Login e Cadastro compartilham a interação; cada tela fornece seus dados e regras.
window.prepararFormularioAuth = ({ seletor, url, dados, validar = () => '', carregando }) => {
  const formulario = document.querySelector(seletor);
  const botao = formulario.querySelector('[type="submit"]');
  const mensagem = formulario.querySelector('[role="status"]');
  const textoOriginal = botao.textContent.trim();

  formulario.querySelectorAll('.reveal').forEach(button => {
    button.disabled = false;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const input = button.parentElement.querySelector('input');
      const mostrar = input.type === 'password';
      input.type = mostrar ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(mostrar));
      button.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
    });
  });
  formulario.addEventListener('submit', async event => {
    event.preventDefault();
    if (botao.disabled || !formulario.reportValidity()) return;
    mensagem.textContent = validar();
    if (mensagem.textContent) return;
    botao.disabled = true;
    botao.textContent = carregando;
    formulario.setAttribute('aria-busy', 'true');
    try {
      const resultado = await enviarAuth(url, dados());
      location.assign(resultado.destino);
    } catch (error) {
      mensagem.textContent = error.name === 'TimeoutError'
        ? 'O servidor demorou. Tente entrar antes de repetir a operação.' : error.message;
    } finally {
      botao.disabled = false;
      botao.textContent = textoOriginal;
      formulario.removeAttribute('aria-busy');
    }
  });
  botao.disabled = false;
};
