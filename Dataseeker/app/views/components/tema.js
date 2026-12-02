// Uma preferência para Home e telas internas. Login/cadastro não carregam este arquivo.
(() => {
  const chave = 'dataseeker-tema';
  const raiz = document.documentElement;
  let armazenamento;

  try {
    armazenamento = window.localStorage;
  } catch {
    // O botão continua funcionando se o navegador bloquear armazenamento.
  }

  function lerTema() {
    try {
      if (armazenamento) {
        return armazenamento.getItem(chave) === 'light' ? 'light' : 'dark';
      }
    } catch {
      // Preserva a escolha desta página quando não for possível ler a preferência.
    }
    return raiz.dataset.theme || 'dark';
  }

  function aplicarTema(tema) {
    raiz.dataset.theme = tema;
    // Usa os arquivos originais da marca, preservando os detalhes roxos.
    document.querySelectorAll('.brand img').forEach((logo) => {
      logo.src = tema === 'light' ? '/assets/logopreta.png' : '/assets/logobranca.png';
    });
    document.querySelectorAll('[data-theme-toggle]').forEach((botao) => {
      const descricao = tema === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro';
      botao.setAttribute('aria-label', descricao);
      botao.setAttribute('title', descricao);
      botao.setAttribute('aria-pressed', String(tema === 'light'));
    });
  }

  // Carregado sem defer no head: a preferência já existe quando o CSS é aplicado.
  aplicarTema(lerTema());
  document.addEventListener('DOMContentLoaded', () => aplicarTema(lerTema()));

  document.addEventListener('click', (evento) => {
    if (!evento.target.closest('[data-theme-toggle]')) return;
    const tema = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
    aplicarTema(tema);
    try {
      armazenamento?.setItem(chave, tema);
    } catch {
      // Não interrompe a navegação nem as demais funções da tela.
    }
  });

  window.addEventListener('storage', (evento) => {
    if (evento.storageArea === armazenamento && (evento.key === chave || evento.key === null)) {
      // Lê o valor atual para não reaplicar um evento antigo de outra aba.
      aplicarTema(lerTema());
    }
  });

  // Também atualiza páginas restauradas pelo Voltar/Avançar do navegador.
  window.addEventListener('pageshow', () => aplicarTema(lerTema()));
})();
