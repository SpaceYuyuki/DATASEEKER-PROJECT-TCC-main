const sair = document.querySelector('[data-logout]');
const feedback = document.querySelector('[data-session-status]');
const gatilho = document.querySelector('.account');
const painel = document.querySelector('#account-panel');
const lista = painel.querySelector('[data-account-list]');

function mostrarPainel(aberto) {
  painel.hidden = !aberto;
  gatilho.setAttribute('aria-expanded', String(aberto));
}

gatilho.addEventListener('click', () => mostrarPainel(painel.hidden));
document.addEventListener('click', event => {
  if (!gatilho.contains(event.target) && !painel.contains(event.target)) mostrarPainel(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !painel.hidden) {
    mostrarPainel(false);
    gatilho.focus();
  }
});

function listarContas(contas) {
  lista.replaceChildren();
  for (const conta of contas) {
    const linha = document.createElement(conta.atual ? 'div' : 'button');
    const nome = document.createElement('strong');
    const email = document.createElement('span');
    const nivel = document.createElement('small');
    const permissoes = { user: 'Usuário', admin: 'Administrador' };
    nome.textContent = conta.nome + (conta.atual ? ' · Atual' : '');
    email.textContent = conta.email;
    nivel.textContent = 'Permissão: ' + (permissoes[conta.papel] || conta.papel || 'Não informada');
    linha.append(nome, email, nivel);
    if (!conta.atual) {
      linha.type = 'button';
      linha.addEventListener('click', async () => {
        linha.disabled = true;
        try {
          const resultado = await enviarAuth('/auth/alternar', { id: conta.id, tipo: conta.tipo });
          location.replace(resultado.destino);
        } catch (error) {
          feedback.textContent = error.message;
          linha.disabled = false;
        }
      });
    }
    lista.append(linha);
  }
}

async function carregarConta() {
  try {
    const response = await fetch('/auth/eu', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
    if (response.status === 401) return location.replace('/login');
    if (!response.ok) throw new Error('Não foi possível carregar sua conta. Atualize a página.');
    const { conta, contas } = await response.json();
    document.querySelectorAll('.account-copy strong').forEach(el => el.textContent = 'Olá, ' + conta.nome + '!');
    document.querySelectorAll('.account-copy > span').forEach(el => el.textContent = conta.empresa || 'Conta pessoal');
    const [inicial = ''] = conta.nome.trim();
    document.querySelectorAll('.account .avatar, [data-initials]').forEach(el => {
      el.textContent = inicial.toLocaleUpperCase('pt-BR');
    });
    document.querySelectorAll('[data-profile]').forEach(el => {
      el.textContent = conta[el.dataset.profile] || 'Não informado';
    });
    // Durante uma atualização, o servidor anterior pode devolver somente a conta ativa.
    listarContas(contas ?? [{ ...conta, atual: true }]);
    feedback.textContent = '';
  } catch (error) { feedback.textContent = error.message; }
}
sair.addEventListener('click', async () => {
  sair.disabled = true;
  try {
    await enviarAuth('/auth/logout', {});
    location.replace('/login');
  } catch (error) { feedback.textContent = error.message; sair.disabled = false; }
});
window.addEventListener('pageshow', carregarConta);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) carregarConta();
});
