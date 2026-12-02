
  (() => {
  const campo = document.querySelector('[data-busca-dashboard]');
  const painel = document.getElementById('busca-resultados');
  if (!campo || !painel) return;

  const tipo = campo.dataset.buscaTipo || 'dashboards';

    if (!['dashboards', 'metas', 'equipes'].includes(tipo)) {
    campo.disabled = true;
    campo.title = 'Busca ainda indisponível.';
    return;
  }

  const url = '/auth/' + tipo;
    const mensagens = {
    dashboards: {
      carregando: 'Buscando dashboards.',
      vazio: 'Nenhum dashboard encontrado.',
      icone: '▦'
    },
    metas: {
      carregando: 'Buscando metas.',
      vazio: 'Nenhuma meta encontrada.',
      icone: '◎'
    },
    equipes: {
      carregando: 'Buscando equipes.',
      vazio: 'Nenhuma equipe encontrada.',
      icone: '👥'
    }
  };

  const carregando = mensagens[tipo].carregando;
  const vazio = mensagens[tipo].vazio;

  campo.disabled = false;
  campo.removeAttribute('title');

  let temporizador;
  let pedido;
  let versao = 0;

  function limpar() {
    clearTimeout(temporizador);
    pedido?.abort();
    versao++;
    painel.hidden = true;
    painel.replaceChildren();
  }

  campo.addEventListener('input', () => {
    limpar();
    const termo = campo.value.trim();
    if (!termo) return;

    const atual = versao;
    painel.hidden = false;
    painel.textContent = carregando;

    temporizador = setTimeout(async () => {
      const controle = new AbortController();
      pedido = controle;
      const limite = setTimeout(() => controle.abort(), 10000);

      try {
        const resposta = await fetch(url + '?q=' + encodeURIComponent(termo), {
          signal: controle.signal
        });

        if (!resposta.ok) {
          throw new Error(resposta.status === 401
            ? 'Entre novamente para pesquisar.'
            : 'Não foi possível pesquisar. Tente novamente.');
        }

        const dados = await resposta.json();
        if (atual !== versao) return;

        const resultados = dados?.[tipo];

        if (!Array.isArray(resultados)) {
          throw new Error('Não foi possível pesquisar. Tente novamente.');
        }

        painel.replaceChildren();
        if (!resultados.length) painel.textContent = vazio;

        for (const resultado of resultados) {
          const item = document.createElement('div');
          item.className = 'busca-item';

          const icone = document.createElement('span');
          icone.className = 'busca-icone';
          icone.setAttribute('aria-hidden', 'true');
          icone.textContent = mensagens[tipo].icone;

          const nome = document.createElement('span');
          nome.textContent = resultado.nome;

          item.append(icone, nome);
          painel.append(item);
        }
      } catch (error) {
        if (atual === versao) {
          painel.textContent = error.name === 'AbortError'
            ? 'A busca demorou demais. Tente novamente.'
            : error.message;
        }
      } finally {
        clearTimeout(limite);
      }
    }, 250);
  });

  campo.addEventListener('keydown', event => {
    if (event.key === 'Escape') limpar();
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.busca-dashboard')) limpar();
  });
})();

