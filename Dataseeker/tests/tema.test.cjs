const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raizProjeto = path.resolve(__dirname, '..');
const chave = 'dataseeker-tema';
const codigo = fs.readFileSync(path.join(raizProjeto, 'app/views/components/tema.js'), 'utf8');

// Cada contexto representa uma aba; o mesmo armazenamento simula a mesma origem.
function criarArmazenamento(valor) {
  const valores = new Map(valor === undefined ? [] : [[chave, valor]]);
  return {
    valores,
    gravacoes: [],
    falhaLeitura: false,
    falhaEscrita: false,
    getItem(nome) {
      if (this.falhaLeitura) throw new Error('Leitura bloqueada');
      return valores.get(nome) ?? null;
    },
    setItem(nome, valorAtual) {
      if (this.falhaEscrita) throw new Error('Escrita bloqueada');
      this.gravacoes.push([nome, valorAtual]);
      valores.set(nome, valorAtual);
    }
  };
}

function criarAba(armazenamento = criarArmazenamento(), acessoBloqueado = false) {
  const eventosDocumento = new Map();
  const eventosJanela = new Map();
  const botoes = [];
  const logos = [{ src: "" }, { src: "" }];
  const html = { dataset: {} };
  const registrar = (eventos, tipo, listener) => {
    const listeners = eventos.get(tipo) || [];
    listeners.push(listener);
    eventos.set(tipo, listeners);
  };
  const disparar = (eventos, tipo, evento = {}) => {
    for (const listener of eventos.get(tipo) || []) listener(evento);
  };
  const documento = {
    documentElement: html,
    querySelectorAll(seletor) {
      if (seletor === '.brand img') return logos;
      assert.equal(seletor, '[data-theme-toggle]');
      return botoes;
    },
    addEventListener(tipo, listener) {
      registrar(eventosDocumento, tipo, listener);
    }
  };
  const janela = {
    get localStorage() {
      if (acessoBloqueado) throw new Error('Armazenamento indisponível');
      return armazenamento;
    },
    addEventListener(tipo, listener) {
      registrar(eventosJanela, tipo, listener);
    }
  };
  vm.runInNewContext(codigo, { document: documento, window: janela }, { filename: 'tema.js' });

  return {
    html,
    logos,
    inserirBotao() {
      const atributos = {};
      const botao = {
        atributos,
        setAttribute(nome, valor) {
          atributos[nome] = valor;
        }
      };
      botoes.push(botao);
      return botao;
    },
    carregar() {
      disparar(eventosDocumento, 'DOMContentLoaded');
    },
    clicar(botao) {
      // Também representa clicar no SVG filho do botão, graças a closest.
      disparar(eventosDocumento, 'click', {
        target: {
          closest(seletor) {
            assert.equal(seletor, '[data-theme-toggle]');
            return botao;
          }
        }
      });
    },
    storage(evento) {
      disparar(eventosJanela, 'storage', evento);
    },
    voltar() {
      disparar(eventosJanela, 'pageshow', { persisted: true });
    }
  };
}

function conferirBotao(botao, tema) {
  const descricao = tema === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro';
  assert.equal(botao.atributos['aria-label'], descricao);
  assert.equal(botao.atributos.title, descricao);
  assert.equal(botao.atributos['aria-pressed'], String(tema === 'light'));
}

test('aplica preferência antes de existir body/botão e usa escuro sem preferência válida', () => {
  for (const valor of [undefined, 'dark', 'desconhecido', 'LIGHT']) {
    assert.equal(criarAba(criarArmazenamento(valor)).html.dataset.theme, 'dark');
  }
  const armazenamento = criarArmazenamento('light');
  const aba = criarAba(armazenamento);
  assert.equal(aba.html.dataset.theme, 'light');
  assert.ok(aba.logos.every((logo) => logo.src === '/assets/logopreta.png'));
  const botao = aba.inserirBotao();
  aba.carregar();
  conferirBotao(botao, 'light');
  assert.deepEqual(armazenamento.gravacoes, []);
});

test('alterna, persiste e atualiza todos os controles acessíveis sem afetar outros cliques', () => {
  const armazenamento = criarArmazenamento();
  const aba = criarAba(armazenamento);
  const botoes = [aba.inserirBotao(), aba.inserirBotao()];
  aba.carregar();
  aba.clicar(null);
  assert.equal(aba.html.dataset.theme, 'dark');
  assert.ok(aba.logos.every((logo) => logo.src === '/assets/logobranca.png'));
  assert.equal(armazenamento.gravacoes.length, 0);
  aba.clicar(botoes[0]);
  assert.equal(aba.html.dataset.theme, 'light');
  botoes.forEach((botao) => conferirBotao(botao, 'light'));
  assert.ok(aba.logos.every((logo) => logo.src === '/assets/logopreta.png'));
  assert.equal(criarAba(armazenamento).html.dataset.theme, 'light');
  aba.clicar(botoes[1]);
  assert.equal(aba.html.dataset.theme, 'dark');
  botoes.forEach((botao) => conferirBotao(botao, 'dark'));
  assert.ok(aba.logos.every((logo) => logo.src === '/assets/logobranca.png'));
  assert.deepEqual(armazenamento.gravacoes, [[chave, 'light'], [chave, 'dark']]);
});

test('sincroniza duas abas e relê preferência atual em vez de reaplicar evento antigo', () => {
  const armazenamento = criarArmazenamento();
  const primeira = criarAba(armazenamento);
  const segunda = criarAba(armazenamento);
  const primeiroBotao = primeira.inserirBotao();
  const segundoBotao = segunda.inserirBotao();
  primeira.carregar();
  segunda.carregar();
  primeira.clicar(primeiroBotao);
  segunda.storage({ key: chave, storageArea: armazenamento, newValue: 'light' });
  assert.equal(segunda.html.dataset.theme, 'light');
  assert.ok(segunda.logos.every((logo) => logo.src === '/assets/logopreta.png'));
  conferirBotao(segundoBotao, 'light');
  segunda.clicar(segundoBotao);
  primeira.storage({ key: chave, storageArea: armazenamento, newValue: 'dark' });
  segunda.storage({ key: chave, storageArea: armazenamento, newValue: 'light' });
  assert.equal(primeira.html.dataset.theme, 'dark');
  assert.equal(segunda.html.dataset.theme, 'dark');
  assert.ok(primeira.logos.concat(segunda.logos).every((logo) => logo.src === '/assets/logobranca.png'));
  conferirBotao(primeiroBotao, 'dark');
  conferirBotao(segundoBotao, 'dark');
  assert.equal(armazenamento.gravacoes.length, 2, 'eventos recebidos não geram nova escrita');
});

test('Voltar/Avançar restaura a preferência atual sem gravação adicional', () => {
  const armazenamento = criarArmazenamento();
  const aba = criarAba(armazenamento);
  const botao = aba.inserirBotao();
  aba.carregar();
  armazenamento.valores.set(chave, 'light');
  aba.voltar();
  assert.equal(aba.html.dataset.theme, 'light');
  assert.ok(aba.logos.every((logo) => logo.src === '/assets/logopreta.png'));
  conferirBotao(botao, 'light');
  assert.equal(armazenamento.gravacoes.length, 0);
});

test('remoção da preferência ou clear restaura escuro; outras chaves/áreas são ignoradas', () => {
  const armazenamento = criarArmazenamento('light');
  const aba = criarAba(armazenamento);
  const botao = aba.inserirBotao();
  aba.carregar();
  armazenamento.valores.delete(chave);
  aba.storage({ key: 'outra-chave', storageArea: armazenamento, newValue: null });
  aba.storage({ key: chave, storageArea: criarArmazenamento(), newValue: null });
  assert.equal(aba.html.dataset.theme, 'light', 'outras chaves/sessionStorage não mudam o tema');
  aba.storage({ key: chave, storageArea: armazenamento, newValue: null });
  assert.equal(aba.html.dataset.theme, 'dark');
  aba.clicar(botao);
  armazenamento.valores.clear();
  aba.storage({ key: null, storageArea: armazenamento, newValue: null });
  assert.equal(aba.html.dataset.theme, 'dark');
  conferirBotao(botao, 'dark');
  assert.equal(armazenamento.gravacoes.length, 1);
});

test('botão continua utilizável quando acesso ao armazenamento é bloqueado', () => {
  const aba = criarAba(criarArmazenamento(), true);
  const botao = aba.inserirBotao();
  aba.carregar();
  assert.equal(aba.html.dataset.theme, 'dark');
  aba.clicar(botao);
  aba.voltar();
  assert.equal(aba.html.dataset.theme, 'light');
  conferirBotao(botao, 'light');
  aba.clicar(botao);
  assert.equal(aba.html.dataset.theme, 'dark');
});

test('falha de leitura preserva tema da página e não impede alternância', () => {
  const armazenamento = criarArmazenamento('light');
  armazenamento.falhaLeitura = true;
  const aba = criarAba(armazenamento);
  const botao = aba.inserirBotao();
  aba.carregar();
  assert.equal(aba.html.dataset.theme, 'dark');
  aba.clicar(botao);
  aba.voltar();
  assert.equal(aba.html.dataset.theme, 'light');
  conferirBotao(botao, 'light');
});

test('falha de escrita não lança erro nem bloqueia alternância local', () => {
  const armazenamento = criarArmazenamento();
  armazenamento.falhaEscrita = true;
  const aba = criarAba(armazenamento);
  const botao = aba.inserirBotao();
  aba.carregar();
  aba.clicar(botao);
  assert.equal(aba.html.dataset.theme, 'light');
  conferirBotao(botao, 'light');
  aba.clicar(botao);
  assert.equal(aba.html.dataset.theme, 'dark');
  assert.equal(armazenamento.gravacoes.length, 0);
});

const paginasComTema = [
  'app/views/projetos/home.html',
  'app/views/projetos/dashboard.ejs',
  'app/views/projetos/meta.ejs',
  'app/views/projetos/equipe.ejs',
  'app/views/projetos/equipe-detalhes.html',
  'app/views/projetos/perfil.html',
  'app/views/projetos/contato.html',
  'Website/Pages/Home1/app/index.html',
  'Website/Pages/Dashboard/app/index.html',
  'Website/Pages/Dashboard/app/dashboard-pbi.html',
  'Website/Pages/Metas/app/index.html',
  'Website/Pages/Equipe/app/index.html',
  'Website/Pages/Perfil/app/index.html'
];

test('as 13 páginas usam o mesmo tema antes da pintura e CSS compartilhado por último', () => {
  const cabecalho = fs.readFileSync(path.join(raizProjeto, 'app/views/partials/cabecalho.ejs'), 'utf8');
  for (const pagina of paginasComTema) {
    const html = fs.readFileSync(path.join(raizProjeto, pagina), 'utf8');
    const head = html.match(/<head>([\s\S]*?)<\/head>/i)?.[1] || '';
    const scripts = [...head.matchAll(/<script\b[^>]*\bsrc="\/app\/views\/components\/tema\.js"[^>]*>/g)];
    assert.equal(scripts.length, 1, pagina + ': um único script compartilhado no head');
    assert.doesNotMatch(scripts[0][0], /\b(?:defer|async)\b/, pagina + ': aplicação síncrona');
    const estilos = [...head.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)]
      .filter((item) => !/href="https?:/.test(item[0]));
    assert.ok(scripts[0].index < estilos[0].index, pagina + ': preferência antes do CSS');
    assert.match(estilos.at(-1)[0], /href="\/static\/tema\.css"/, pagina + ': CSS de tema por último');
    const incluiCabecalho = /include\(['"]\.\.\/partials\/cabecalho['"]/.test(html);
    const corpo = html + (incluiCabecalho ? cabecalho : '');
    assert.equal((corpo.match(/\bdata-theme-toggle\b/g) || []).length, 1, pagina + ': um controle');
    assert.doesNotMatch(html, /classList\.toggle\(['"]light-theme['"]/, pagina + ': sem controlador antigo');
  }
});

test('login e todos os cadastros continuam fora do tema compartilhado', () => {
  const paginas = [
    'app/views/projetos/cadastro.html',
    'app/views/projetos/pessoal.html',
    'app/views/projetos/corporativo.html',
    'Website/Pages/Cadastro/app/index.html',
    'Website/Pages/Cadastro/app/pessoal.html',
    'Website/Pages/Cadastro/app/corporativo.html',
    'Website/Pages/Login/app/index.html'
  ];
  for (const pagina of paginas) {
    const html = fs.readFileSync(path.join(raizProjeto, pagina), 'utf8');
    assert.doesNotMatch(html, /tema\.(?:js|css)|data-theme-toggle/, pagina);
  }
});
