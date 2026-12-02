# Dashboard — guia de funcionamento e estudo

Estado conferido em 22/11/2026. Caminhos de código abaixo partem de Dataseeker.

## Da URL até a página

1. O navegador pede /dashboard.
2. app/routes/pages.js chama exigirConta, de app/middlewares/autenticacao.js.
3. O middleware valida a sessão, consulta a conta ativa, atribui req.conta e impede cache da resposta privada.
4. res.render('projetos/dashboard', { nome: req.conta.nome }) procura o template dentro de app/views, conforme Config/express.js.
5. dashboard.ejs inclui o menu lateral e o cabeçalho. O navegador recebe HTML, sem executar EJS.

O nome usado em render não leva a extensão porque o motor EJS já está configurado. A URL pode continuar sendo /dashboard; extensão do arquivo e endereço público são conceitos diferentes. O alias antigo /app/views/projetos/dashboard.html só redireciona.

## Arquivos relacionados

| Arquivo | Responsabilidade |
| --- | --- |
| app/routes/pages.js | Acesso e renderização das telas. |
| app/views/projetos/dashboard.ejs | Conteúdo da central e modal visual. |
| app/views/partials/menu-lateral.ejs | Navegação com pagina: 'dashboard'. |
| app/views/partials/cabecalho.ejs | Nome, pesquisa e menu de contas. |
| app/views/components/buscar-dashboards.js | Interação compartilhada das buscas de Dashboard e Metas. |
| app/routes/dashboards.js | Valida q e devolve { dashboards: [...] }. |
| app/infra/dashboards.js | Consulta provisória no MySQL. |
| app/views/components/criar-dashboard.js | Abre o dialog e trata seleção local de arquivo. |
| static/dashboard.css e static/criar-dashboard.css | Layout da página e do modal. |
| static/buscar-dashboards.css | Painel flutuante da pesquisa. |

## A busca hoje

O cabeçalho sem parâmetro busca assume dashboards. O JavaScript usa esse tipo para formar /auth/dashboards e ler dados.dashboards. A rota exige sessão e valida string de até 100 caracteres, com trim. Lista vazia é uma resposta normal.

O DAO ainda pesquisa a tabela Metas pelos marcadores ROLE = 'Dashboard' e id_projeto = 0, usando mes_meta como nome. Isso é um adaptador legado, não o catálogo definitivo. Embora a rota passe req.conta ao método, o método declara apenas termo e não filtra a conta. Não usar esse caminho para dashboards reais privados antes de corrigir a consulta.

A tabela Dashboard agora existe para os vínculos das metas, mas a pesquisa de dashboards não foi migrada automaticamente para ela. Criar uma tabela não altera um SELECT já escrito em outro arquivo.

## O modal de criação

criar-dashboard.js habilita os acionadores se dialog.showModal existir, abre/fecha o dialog e devolve foco ao botão usado. selectFile confere quantidade e extensão do arquivo e mostra o nome. clearSelection limpa o estado visual. Eventos dragover/drop evitam navegação acidental e permitem a seleção visual por arraste.

O código não lê bytes da planilha, não envia upload, não chama Sheets/Power BI e não grava um Dashboard. A extensão permitida é um filtro da interface, não uma validação de conteúdo implementada no servidor.

## O que conferir ao alterar

Menu Dashboard ativo, nome da conta, abertura/fechamento do modal, carregamento único dos scripts e requisição somente a /auth/dashboards. Resultados são elementos div com texto; ainda não abrem relatórios. A grade vazia continua fixa.

Não editar Website/Pages/Dashboard/app/index.html esperando mudar /dashboard: é outra página servida pelo servidor. A prévia dashboard-pbi.html pertence a essa árvore e tem gráficos fixos. A consolidação desses caminhos está pendente de revisão.

Leia também [EJS](EJS-RESUMO.md), [busca](../components/BUSCA-RESUMO.md), [resumo da seção](../../../Website/Pages/Dashboard/RESUMO.md) e [revisões](../../../docs/REVISOES.md).

## Organização — 23/11/2026

A central é dashboard.ejs, renderizada por /dashboard. Busca integrada; DAO continua provisório em Metas, sem catálogo autorizado por registro. Criação e integração BI continuam pendentes. O HTML de Pages e a prévia Power BI permanecem publicados.

Este guia permanece junto da tela atual. O resumo em Website/Pages conserva o histórico da seção; não indica que a cópia HTML tenha recebido a migração. [Mapa geral](../../../docs/ORGANIZACAO.md).

## 26/11/2026 — Tema compartilhado

Implementados tema claro/escuro sincronizado com a Home, botão no cabeçalho compartilhado e adaptação de cards, busca, menu de contas e modal de criação. A versão paralela de Dashboard e a prévia local Power BI usam o mesmo controle. Integrações e criação real continuam pendentes.

Guia: [tema compartilhado](../components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Não houve alteração de SQL, autenticação ou rotas; as pendências anteriores de EJS estático e testes de rotas permanecem.


## Polimento dos cabeçalhos — 27/11/2026

Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
