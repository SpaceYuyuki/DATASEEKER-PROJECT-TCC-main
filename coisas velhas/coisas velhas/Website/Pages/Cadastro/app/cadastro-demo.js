/* Acesso temporário para testar as telas. Não cria conta nem autentica. */
(() => {
  'use strict';

  const botao = document.querySelector('[data-cadastro-demo]');
  if (!botao) return;

  // Substituir esta função pela chamada ao cadastro real quando a API existir.
  // Somente resolver após o servidor confirmar o cadastro e a sessão.
  async function cadastrarConta() {
    // A demonstração não lê nem armazena os campos, especialmente senhas.
    return { modo: 'demonstracao' };
  }

  function abrirDashboard() {
    window.location.assign('../../Dashboard/app/index.html');
  }

  botao.disabled = false;
  botao.addEventListener('click', async () => {
    botao.disabled = true;
    try {
      await cadastrarConta();
      abrirDashboard();
    } catch {
      botao.textContent = 'Tentar novamente';
      botao.disabled = false;
    }
  });

  window.addEventListener('pageshow', () => { botao.disabled = false; });
})();
