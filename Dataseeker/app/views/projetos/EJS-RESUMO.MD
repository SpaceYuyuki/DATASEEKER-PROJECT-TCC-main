# EJS — rotas, includes e responsabilidades

Guia de estudo do estado de 22/11/2026. EJS está autorizado como migração gradual; a orientação antiga de não criar EJS foi superada pelo pedido do usuário. A migração não é uma ordem de converter todos os arquivos.

## O que executa onde

| Camada | Execução | Responsabilidade |
| --- | --- | --- |
| app/routes/pages.js | Node/Express | Recebe a URL, exige conta e escolhe o template. |
| app/middlewares/autenticacao.js | Node/Express | Valida sessão e obtém req.conta. |
| app/views/projetos/*.ejs | Servidor | Monta HTML com dados e includes. |
| app/views/partials/*.ejs | Servidor | Reutiliza fragmentos como cabeçalho e menu. |
| app/views/components/*.js | Navegador | Eventos, fetch, modal e menu de contas. |
| static/*.css | Navegador | Aparência e responsividade. |
| app/infra/*.js | Servidor | Acesso ao MySQL. |

Apesar da pasta components ficar dentro de views, seus arquivos .js são scripts públicos de navegador. Essa mistura de localização com responsabilidade está registrada para revisão; não significa que o navegador execute os DAOs.

## Configuração e renderização

Config/express.js define view engine como ejs e views como app/views. Assim, res.render('projetos/meta', { nome: req.conta.nome }) procura app/views/projetos/meta.ejs, executa a montagem no servidor e entrega HTML ao navegador.

A extensão do arquivo não precisa aparecer em /metas. Os endereços antigos com .html são aliases de compatibilidade registrados nas rotas. Eles podem existir mesmo depois de o arquivo físico ter sido renomeado.

| URL | Template | Parâmetro do menu | Contexto da busca |
| --- | --- | --- | --- |
| /dashboard | projetos/dashboard.ejs | dashboard | dashboards, por padrão. |
| /metas | projetos/meta.ejs | metas | metas, informado explicitamente. |
| /equipe | projetos/equipe.ejs | equipe | dashboards por padrão; corrigir na próxima etapa. |

As três rotas passam nome. Elas ainda não passam listas de dashboards, metas ou equipes para montar o conteúdo principal. A pesquisa usa chamadas fetch separadas.

## As três marcações principais

- <% código %>: executa JavaScript no servidor sem imprimir o valor. Exemplo atual: declarar tipoBusca com um valor padrão.
- <%= valor %>: imprime o valor escapando caracteres HTML. É o uso correto para nome da conta e textos variáveis.
- <%- conteúdo %>: imprime HTML sem escape. É usado com include para inserir a estrutura do partial; não deve imprimir diretamente texto livre de usuário ou dados do banco.

Usar <%= include(...) %> escaparia as tags do fragmento e poderia mostrá-las como texto. Usar <%- nome %> retiraria a proteção necessária a um nome fornecido por uma conta. O operador não é escolhido pela aparência do texto, mas pela origem e finalidade do conteúdo.

## O include e seus parâmetros

include('../partials/menu-lateral', { pagina: 'metas' }) inclui um fragmento relativo ao arquivo que o chama. O objeto fornece a indicação da página ao partial. pagina não muda a rota: controla o destaque no menu. href é quem define o destino do link.

A comparação pagina === 'metas' decide se a classe active será acrescentada e se aria-current terá page ou false. A parte visual e a indicação acessível devem concordar.

include('../partials/cabecalho', { busca: 'metas' }) fornece o contexto de pesquisa. nome continua disponível pelos dados recebidos na renderização. typeof busca retorna o tipo; a comparação com 'undefined' permite detectar que não foi informada uma variável e adotar um padrão. Esse padrão atualmente explica a busca de Dashboard na tela de Equipes.

## Caminhos e recursos compartilhados

src carrega um recurso, como imagem ou script; href indica destino de link ou referência de recurso conforme a tag. Uma logo em img continua usando src. O link que envolve a logo usa href.

Os scripts ajustados usam caminhos absolutos a partir do site: /app/views/components/criar-dashboard.js e, quando carregado, /app/views/components/metas-modal.js. Caminhos relativos de includes são resolvidos no servidor; caminhos de src/href do HTML são resolvidos pelo navegador a partir da URL da página. São mecanismos diferentes.

O menu e o cabeçalho dependem dos símbolos SVG, do CSS e dos scripts carregados pela página que inclui os fragmentos. Reutilizar somente o HTML não garante a presença desses recursos. Manter IDs únicos por documento e evitar incluir o mesmo script duas vezes.

## Pendências relevantes

O servidor ainda publica app/views/projetos por express.static após exigirConta. A conferência HTTP com sessão simulada recebeu os três .ejs como texto-fonte. Os templates devem ficar acessíveis pela renderização; corrigir essa publicação antes de ampliar o conjunto de templates.

meta.ejs perdeu o carregamento de metas-modal.js. O nome também é escrito por <%= nome %> e atualizado depois por sessao.js com /auth/eu; isso é uma sobreposição a revisar com cuidado, pois o script ainda monta avatar, empresa e menu de contas.

As próximas conversões precisam de decisão por página. [CONTINUIDADE](../../../Website/Pages/CONTINUIDADE.md) contém a matriz de candidatas, incluindo Perfil, Contato, equipe-detalhes, Login, Home e cadastros. [REVISOES](../../../docs/REVISOES.md) registra organização proposta; nenhuma reorganização foi aplicada neste fechamento.