# Variáveis e responsabilidades — estado atual

Revisado em 04/11/2026. Caminhos partem de Dataseeker. Classes e IDs HTML são seletores, não variáveis de negócio. Este guia resume os elementos centrais; não substitui a leitura do código.

## Formulários e sessão

| Elemento | Responsabilidade |
| --- | --- |
| `prepararFormularioAuth` em `app/views/components/auth-api.js` | Recebe seletor, url, dados, validar e carregando; controla validação visual, envio, mensagens e visibilidade da senha. |
| `enviarAuth(url, dados)` | Obtém CSRF, envia JSON com X-CSRF-Token e trata respostas; timeout de 10s para token e 15s para POST. |
| `login.js` | Lê e-mail/senha e configura POST /auth/login. |
| `cadastro.js` | Lê campos pessoais/corporativos, compara confirmação e configura POST /auth/cadastro. |
| `req.session.conta` | Par id/tipo ativo. |
| `req.session.contas` | Pares id/tipo das contas já autenticadas na mesma sessão. |
| `req.session.inicio`, `csrf` | Início do prazo absoluto e token de operação. |
| `req.conta` | Registro recuperado pelo middleware; hash nunca é exposto pela API. |
| `dataseeker.sid` | Cookie com identificador assinado; dados da sessão ficam no MySQL. |
| `carregarConta`, `listarContas`, `mostrarPainel` em `sessao.js` | Consultam /auth/eu, mostram conta/menu e permitem alternância autenticada. |
| `data-profile`, `data-initials`, `data-logout` | Alvos da identidade, inicial e botão de saída. Campos ausentes mostram Não informado. |

`formulario`, `botao`, `mensagem` e `textoOriginal` são referências/estado local do formulário. Não armazenam autenticação. A confirmação da senha não é gravada; o controller recebe os campos, valida e gera o hash. Saída encerra todas as contas da sessão.

## Ambiente e banco

DB_HOST, DB_PORT, DB_USER, DB_PASSWORD e DB_NAME configuram o pool no servidor. SESSION_SECRET assina a sessão; APP_ORIGIN delimita a origem permitida; NODE_ENV controla modo de produção; TRUST_PROXY só deve ser ativado com proxy controlado; PORT define a porta. `pool` reutiliza conexões; `sessionStore` persiste sessões. Detalhes de colunas e restrições no [guia do banco](../../database/RESUMO.md).

## Interface e módulos

- Home: `themeButton` alterna tema; `light` representa o estado visual; `link` é o item de navegação. Gráficos permanecem ilustrativos.
- CSS: `--bg`, `--text`, `--muted`, `--line`, `--purple` e `--surface` definem cores; `--sidebar` e `--gutter` dimensões do layout; `--bar` é altura ilustrativa de barra. Os valores são locais a cada folha/escopo.
- Dashboard: `.dashboard-grid`, `.empty-card` e `.placeholder-card` organizam a central. `dialog`, `triggers` e `opener` cuidam do modal; `fileInput`, `dropzone`, `selectedFile`, `fileName` e `fileError` cuidam da seleção visual. `selectFile` e `clearSelection` não leem/enviam conteúdo. `powerbi-container` é área reservada, sem SDK ou conexão funcional.
- Metas: `goalDialog`, `openGoalDialog` e `data-close-goal-dialog` abrem/fecham o modal fixo. `.summary-grid` e `.goals-empty` apresentam zeros/estado vazio. Estilos `.goal-row` não representam dados reais carregados.
- Equipe: `.teams-grid`, `.team-card`, `.team-members` e `.member-avatars` apresentam exemplos; filtros desativados. Entrar no HTML ativo é link para detalhes, não uma função de cadastro/convite.
- Perfil: a identidade vem de `sessao.js`; a antiga função de edição local não é o fluxo atual. Editar/senha/acessos estão desativados. Não há persistência de telefone, nascimento ou setor.
- Contato: `reason`/`details` identificam campos; os nomes `title`/`body` compõem o rascunho de issue via GET. Não são campos enviados ao MySQL.

[Roteiro de estudo](Login/ROTEIRO-ESTUDO.md) · [Continuidade](CONTINUIDADE.md) · [Histórico](../../docs/ATUALIZACOES.md).

# Variáveis e responsabilidades — atualização de 22/11/2026

Esta seção documenta o contrato atual da migração EJS e da pesquisa. A implementação atual prevalece sobre descrições anteriores.

| Nome | Origem | Uso e limite |
| --- | --- | --- |
| req.session.conta | Login/alternância de conta. | Identidade { id, tipo } ativa; não confiar em ID enviado na pesquisa. |
| req.conta | Middleware exigirConta. | Registro de conta validado no servidor. |
| nome | Objeto passado a res.render. | Texto exibido com <%= nome %>; sessao.js também atualiza a saudação depois. |
| pagina | Segundo argumento do include de menu. | dashboard, metas ou equipe; controla active/aria-current, não a URL. |
| busca | Segundo argumento do include de cabeçalho. | Contexto da pesquisa; ausente assume dashboards. |
| tipoBusca | Variável local de cabecalho.ejs. | Produz texto acessível, placeholder e data-busca-tipo. |
| data-busca-tipo / dataset.buscaTipo | HTML do campo / DOM. | Transporta o contexto ao JavaScript; não concede autorização. |
| tipo | buscar-dashboards.js. | Hoje aceita somente dashboards/metas. |
| termo / req.query.q | Campo de pesquisa / URL. | String com trim, até 100 caracteres, valor parametrizado na SQL. |
| versao / atual | JavaScript da busca. | Impede que resposta antiga sobrescreva pesquisa nova. |
| temporizador / pedido | JavaScript da busca. | Espera de 250 ms e controlador de cancelamento. |
| dados[tipo] | JSON retornado pela API. | Lista correspondente ao contexto: metas ou dashboards. |
| coluna | app/infra/metas.js. | Escolhida apenas entre id_pessoal/id_corp, conforme o tipo validado. |
| id_dashboard | Metas/Dashboard. | Relação local, não um ID de relatório Power BI. |
| id_equipe | Dashboard/Equipe/Equipe_Membros. | Equipe vinculada e autorização por participação. |

URLs e templates são distintos: /metas é a rota; projetos/meta é o nome relativo usado em render; app/views/projetos/meta.ejs é o arquivo. Arquivos .sql descrevem comandos de estrutura; não são carregados como módulos ao buscar.

Para estudar a execução, acompanhe [Metas](../../app/views/projetos/METAS-RESUMO.md), [EJS](../../app/views/projetos/EJS-RESUMO.md) e [busca](../../app/views/components/BUSCA-RESUMO.md).


## Organização dos arquivos — 23/11/2026

Este arquivo continua como consulta de conceitos; o roteiro por página está nos [guias próximos das telas](../../app/views/projetos/RESUMO.md). A [organização](../../docs/ORGANIZACAO.md) distingue template de servidor, script de navegador, CSS, DAO e SQL. Detalhes de estudo existentes não foram removidos.
