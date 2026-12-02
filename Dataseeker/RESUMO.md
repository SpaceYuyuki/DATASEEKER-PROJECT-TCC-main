# DataSeeker — documentação atual

Revisão documental em 04/11/2026, baseada nos arquivos atuais e nas decisões registradas do projeto. Não representa uma nova execução de testes ou consulta ao banco em funcionamento.

## Por onde começar

- [Continuidade e situação de cada seção](Website/Pages/CONTINUIDADE.md).
- [Roteiro de estudo da autenticação](Website/Pages/Login/ROTEIRO-ESTUDO.md).
- [Funcionamento da autenticação](Website/Pages/Login/ETAPA-3.md).
- [Banco de autenticação](database/RESUMO.md).
- [Variáveis e responsabilidades](Website/Pages/VARIAVEIS.md).
- [Registro de atualizações e histórico](docs/ATUALIZACOES.md).

## Implementado

Cadastro pessoal/corporativo no MySQL, hash bcrypt, login, sessão persistente, alternância entre contas autenticadas, logout de toda a sessão, expiração, CSRF e limites de requisições. Páginas internas exigem sessão; a identidade da conta ativa alimenta o cabeçalho e o Perfil. Não há acesso demo que dispense login.

Dashboard, Metas e Equipe têm interfaces e interações de apresentação, mas ainda não possuem integração de dados de negócio. Perfil não permite editar/salvar a conta. Contato encaminha o formulário a um rascunho de issue no GitHub, cuja publicação depende do usuário.

## Executar

Com Node 22.9+ e MySQL ativo, configure o ambiente pelo `.env.example` e execute `npm ci` quando precisar instalar as dependências. Na pasta Dataseeker, execute `npm start` ou `node app.js`, apenas um deles. O app carrega o `.env` ao lado de `app.js`. Abra `http://localhost:3000/login`; para a Home, `http://localhost:3000/`. Pare com Ctrl+C. Reinicie o processo após alterar o backend.

`npm test` usa banco simulado. `npm run test:login:mysql` usa a base configurada e cria/remove contas temporárias; leia o guia de autenticação antes de executá-lo. Segredos do `.env` não devem ser versionados.

## Direção aprovada e pendências

MySQL continua responsável por contas e dados do sistema. Google Sheets será a fonte analítica alimentada por formulário; Power BI será responsável pelos relatórios/visualização. O banco deverá guardar os vínculos de equipe/projeto com planilha e relatório. Essa direção de 29/10 ainda não foi implementada: esquema, campos, permissões, licenciamento/incorporação e atualização precisam de definição.

O código atual redireciona `/` para `app/views/projetos/home.html`; também existe `Website/Pages/Home1/app/index.html`. Isso diverge da decisão histórica de manter uma única Home em Home1. A revisão documental registra a divergência; não remove nem elege novamente arquivos. Confira os destinos em `app/routes/pages.js` e `Config/express.js` antes de editar telas.

Preservar identidade visual, HTML com tags em linhas próprias e dois espaços de indentação, CSS com propriedades separadas. Não criar EJS. A configuração legada do motor em `Config/express.js` não é autorização para criar templates. Pastas `coisas velhas` estão fora do desenvolvimento ativo.

## 10/11/2026 — Busca de dashboards

Pronto: busca autenticada por nome no cabeçalho de /dashboard, resultados com ícone e estados de carregamento/ausência/erro; versão paralela de Dashboard usa os mesmos JS/CSS. Provisório: adaptador lê apenas objetos marcados de teste em Metas, sem mudança no esquema. Dashboard fantasma criado (id_meta 1) e mantido para teste manual do usuário. Remoção somente após autorização explícita; preservar busca. Catálogo real e permissões por vínculo ainda precisam ser integrados, sem nomes fixos na interface. Testes HTTP e consulta real aprovados; conferência visual pelo usuário pendente. Detalhes e comandos em Website/Pages/Dashboard/RESUMO.md e database/RESUMO.md.

## Correção da execução da busca — 10/11/2026

Confirmado: Dashboard fantasma já persistido em Metas, id_meta 1, e encontrado pela consulta real. A instância na porta 3000 retornava HTTP 404 para /auth/dashboards: processo antigo sem carregar a nova rota. Reiniciar o Node após adicionar rotas; atualizar o navegador. Não duplicar o registro nem criar outra tabela. Retirados tests/dashboards.test.cjs, database/dashboard-fantasma.cjs, script npm test:busca e a injeção de catálogo exclusiva do teste. Busca e registro mantidos. Remoção do registro ainda depende da autorização após teste.

## Etapa concluída — 10/11/2026

Usuário confirmou o funcionamento da busca e autorizou a remoção do fantasma. Excluído somente o registro id_meta 1, com nome Dashboard fantasma, marcador Dashboard teste e id_projeto 0. Retirados o campo teste da resposta, o sufixo visual de teste e o marcador exclusivo do fantasma na consulta. Os auxiliares de criação/remoção e teste já haviam sido excluídos. Nenhum ícone/HTML exclusivo ficou na página: o ícone de resultado é genérico da busca.

Preservados campo, CSS, JS, rota autenticada e consulta parametrizada. O adaptador provisório agora aceita registros marcados ROLE = Dashboard e id_projeto = 0 em Metas; não há nenhum dashboard criado por esta entrega. Não converte metas comuns em dashboards. Quando o catálogo real for implementado, substituir este adaptador e aplicar os vínculos/permissões da conta. Criação real continua pendente. O estado sem resultados após a remoção é esperado. Este registro substitui as pendências anteriores de teste e autorização de remoção.

## 19/11/2026 — Migração inicial para EJS

Iniciada a migração gradual das telas para EJS, com alterações realizadas manualmente pelo usuário durante o estudo. Esta decisão atualiza a orientação anterior de não criar arquivos EJS.

### Implementado

- `dashboard.html` renomeado para `app/views/projetos/dashboard.ejs`.
- `meta.html` renomeado para `app/views/projetos/meta.ejs`.
- Rotas `/dashboard` e `/metas` protegidas por `exigirConta`, utilizando `res.render()`.
- Nome da conta autenticada enviado às telas por `nome: req.conta.nome` e exibido com `<%= nome %>`.
- Criados `app/views/partials/cabecalho.ejs` e `menu-lateral.ejs`, utilizados pelo Dashboard através de `include`.
- Links principais do menu ajustados para `/`, `/dashboard`, `/metas`, `/equipe` e `/perfil`.
- Endereços antigos de Dashboard e Metas redirecionam para as novas rotas, preservando os links existentes.

| Rota atual | Template |
| --- | --- |
| `/dashboard` | `app/views/projetos/dashboard.ejs` |
| `/metas` | `app/views/projetos/meta.ejs` |

A configuração de EJS já existia em `Config/express.js`. Os endereços antigos terminados em `.html` são apenas redirecionamentos de compatibilidade.

### Situação atual

Dashboard utiliza os dois includes. Metas já é renderizada pelo EJS, mas ainda mantém cabeçalho e menu dentro do próprio template.

A busca existente foi preservada no Dashboard. Metas continua com interface de apresentação e modal, sem CRUD ou consulta real de metas.

### Verificação

Funcionamento confirmado manualmente pelo usuário e arquivos conferidos. Os testes automáticos ainda precisam ser atualizados e executados após a migração. Os testes aprovados no início da conversa ocorreram antes dessas alterações.

# DataSeeker — resumo do fechamento de 22/11/2026

O trabalho do dia concluiu a integração de código da busca de Metas: o cabeçalho identifica o contexto, o navegador consulta a rota própria e o banco filtra metas pelo acesso ao dashboard. A busca de Equipes é a próxima etapa funcional. A migração para EJS já abrange Dashboard, Metas e a central de Equipes; a seleção das próximas páginas será feita conforme necessidade, antes de renomear arquivos.

Este fechamento documenta alterações aplicadas manualmente pelo usuário e conferidas no repositório ativo. A análise geral e a geração destes relatórios não refatoraram o código da aplicação nem modificaram registros do banco. Os documentos estão preparados para aplicação manual. Data local do fechamento: 22/11/2026, horário de São Paulo.

## O que foi entregue na etapa

| Entrega | Situação observada |
| --- | --- |
| Rotas de telas | /dashboard, /metas e /equipe exigem conta e usam res.render(). |
| Templates | app/views/projetos/dashboard.ejs, meta.ejs e equipe.ejs. |
| Componentes EJS | Menu lateral e cabeçalho compartilhados nas três telas. |
| Destaque do menu | Parâmetro pagina controla classe active e aria-current. |
| Contexto da busca | Metas informa busca: 'metas'; o cabeçalho publica data-busca-tipo. |
| Banco de Metas | nome_meta, id_dashboard, índice e relações com Dashboard/Equipe_Membros aplicados e conferidos durante a sessão. |
| Busca de Metas | GET /auth/metas, consulta parametrizada e autorização herdada do dashboard. |
| Busca no navegador | Um único listener por campo; URL, chave JSON e mensagens escolhidas pelo contexto. |
| Correção de duplicação | O código antigo que também consultava dashboards foi removido do arquivo atual. |

O bloqueio temporário que impedia digitar em Metas também foi retirado. O script atual permite os contextos dashboards/metas. Resultados são nomes com ícone, sem navegação para o detalhamento e sem alteração da lista principal de metas.

## O que continua provisório ou pendente

- A central /equipe inclui o cabeçalho sem informar busca. Por isso, hoje recebe dashboards como contexto padrão. Ainda não existe /auth/equipes nem consulta de equipes para a busca.
- A busca de Dashboard ainda consulta registros legados em Metas, com ROLE = 'Dashboard' e id_projeto = 0. Ela não usa a nova tabela Dashboard nem filtra pela conta recebida. A existência de sessão não substitui a autorização dos registros.
- Metas tem consulta de pesquisa real; a grade, os indicadores zerados e o estado sem dashboards da tela continuam de apresentação. Não há CRUD, cálculos ou alertas integrados.
- Foi encontrada uma regressão: meta.ejs não carrega metas-modal.js. O botão de abrir o modal permanece disabled no HTML atual. O teste manual anterior do modal não comprova o estado deste arquivo final.
- A publicação estática de app/views/projetos ainda entrega fontes .ejs a uma conta autenticada que acesse o caminho direto. Corrigir a publicação de arquivos antes de ampliar a migração.
- Os testes existentes ainda esperam o fluxo antigo das URLs .html e falharam na conferência final. Não registrar a suíte como aprovada.

O registro temporário chamado Dashboard fantasma foi removido em uma entrega anterior. Não há instrução para recriá-lo ou repetir sua exclusão. Uma pesquisa vazia não justifica inserir dados fictícios.

## Como estudar e retomar

1. Leia [CONTINUIDADE](Website/Pages/CONTINUIDADE.md) para a ordem da próxima sessão.
2. Leia o [guia EJS](app/views/projetos/EJS-RESUMO.md) para entender rota, template e include.
3. Estude os guias de [Dashboard](app/views/projetos/DASHBOARD-RESUMO.md), [Metas](app/views/projetos/METAS-RESUMO.md), [Equipe](app/views/projetos/EQUIPE-RESUMO.md) e [busca compartilhada](app/views/components/BUSCA-RESUMO.md).
4. Consulte o [banco](database/RESUMO.md), as [revisões propostas](docs/REVISOES.md) e as [verificações do fechamento](docs/VERIFICACOES-2026-11-22.md).

## Executar e preservar decisões

Na pasta Dataseeker, com MySQL ativo e ambiente já configurado, execute npm start ou node app.js, somente um processo. Abra http://localhost:3000/login. Alterações de backend precisam de reinício; alterações de arquivo estático podem exigir Ctrl+F5. Não executar novamente os ALTERs nem metas-vinculos.sql sobre a base já migrada.

O usuário autorizou a migração gradual para EJS; a antiga proibição está superada para esse trabalho. Preservar a identidade visual, usar dois espaços de indentação e tags HTML em linhas próprias, com propriedades CSS separadas. Pastas chamadas COISAS VELHAS/coisas velhas continuam excluídas do desenvolvimento ativo.

MySQL permanece responsável por contas e vínculos do sistema. Sheets como fonte analítica e Power BI como visualização continuam sendo a direção aprovada, ainda sem integração real. O modelo de projetos e os identificadores externos não devem ser inventados durante a busca de Equipes.

## Organização dos arquivos — 23/11/2026

Organização documental concluída sem mudar a estrutura funcional. Guias próximos das telas, mapa das duas árvores, índice de relatórios e textos de planejamento reunidos. Nenhum código, SQL ou arquivo histórico em coisas velhas foi alterado. Veja [mapa e justificativas](docs/ORGANIZACAO.md).

## 26/11/2026 — Home e tema compartilhado

Implementadas as correções da Home e o tema claro/escuro em suas duas entradas e nas 11 telas internas publicadas, incluindo equipe-detalhes e prévia local Power BI. Login e todos os cadastros ficam fora dessa alteração; Manual ainda não tem tela. O controle único usa localStorage por navegador/origem, sem backend, conta ou SQL. A Home passa a apresentar uma prévia coerente com a central atual e seções enxutas ao longo da página; Contato sai da apresentação pública.

O [guia do tema](app/views/components/TEMA-RESUMO.md) explica arquivos, carregamento e sincronização entre abas/navegação. Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Não foram repetidas as suítes antigas de autenticação nem testes MySQL. Permanecem pendentes o script do modal de Metas, a busca própria de Equipe, a publicação estática de EJS e as expectativas antigas dos testes de rotas. Nenhuma nova conversão EJS foi feita.


## Correção da captura da Home — 26/11/2026

Esclarecimento do usuário: usar exatamente a segunda captura enviada, da tela real, e não uma reconstrução em HTML/CSS. Substituída a miniatura nas duas Homes por `/assets/dashboard-captura-home.png`, copiada integralmente do PNG anexado. Imagem responsiva, proporção 1351 × 649 preservada, sem recorte ou filtros; a captura permanece escura também no tema claro, pois suas cores fazem parte do arquivo original. Removidos HTML, símbolos exclusivos e CSS da miniatura descartada.

Este registro substitui a descrição anterior da prévia recriada e de sua adaptação de cores ao tema. As demais seções da Home e o tema compartilhado continuam como implementados. Arquivo original e cópia conferidos por SHA-256; nenhuma imagem gerada nesta correção.


## Logos originais por tema — 26/11/2026

Corrigida a marca nas páginas com tema compartilhado: `tema.js` escolhe `/assets/logobranca.png` no escuro e `/assets/logopreta.png` no claro para todas as imagens de marca, incluindo cabeçalho, menu e rodapé. São os arquivos existentes do projeto, sem edição da imagem. Removido o filtro CSS que escurecia a logo branca e apagava os detalhes roxos. A escolha acompanha o mesmo fluxo de tema, inclusive recarga, outras abas e Voltar/Avançar, sem novo armazenamento ou controlador. Login/cadastro e a captura original da Home permanecem preservados.


## Polimento dos cabeçalhos — 27/11/2026

Retirada a barra de pesquisa de Perfil e Contato, incluindo a versão paralela de Perfil em Website/Pages. Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
