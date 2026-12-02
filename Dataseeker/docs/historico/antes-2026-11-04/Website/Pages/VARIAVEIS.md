# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/VARIAVEIS.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
## Autenticação — variáveis vigentes (27/10/2026)

- prepararFormularioAuth: configura a interação compartilhada. Recebe seletor, url, carregando, dados (leitura no envio) e validar (mensagem ou vazio). Mantém internamente formulario, botao, mensagem e textoOriginal. Detalhes em [Login/ROTEIRO-ESTUDO.md](Login/ROTEIRO-ESTUDO.md).

- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME: conexão local, somente no servidor.
- SESSION_SECRET: segredo de assinatura; APP_ORIGIN: origem permitida; NODE_ENV: modo; TRUST_PROXY: proxy controlado; PORT: porta do servidor.
- req.session.conta: apenas id/tipo; inicio: instante do login; csrf: token de operação. Cookie dataseeker.sid: ID assinado, não os dados da conta.
- req.conta: conta consultada na requisição; seu hash nunca sai pela API.
- pool: conexões reutilizadas; sessionStore: armazenamento persistente de sessões no MySQL.
- enviarAuth: função compartilhada que obtém token CSRF e envia JSON; scripts da tela exibem mensagens usando textContent.

Guia atual: [Login/ETAPA-3.md](Login/ETAPA-3.md). Descrições antigas de retorno 501/ausência de sessão abaixo são históricas.

# Variáveis e campos das telas DataSeeker

## Metas — interface estática

Metas possui apenas JavaScript de abertura e fechamento do pop-up, sem handlers de dados. A página carrega a base CSS do Dashboard e o CSS próprio de Metas. O estado atual é vazio: quatro zeros fixos, sem elementos `<progress>` ou linhas no HTML.

| Seletor/propriedade | Responsabilidade visual |
| --- | --- |
| `.metas-page`, `.goals-content` | Escopo e conteúdo da página, sem banner. |
| `.summary-grid`, `.summary-card` | Cards de totais ilustrativos. |
| `.goals-empty` | Painel de descanso com ícone, título e orientação, sem botão central. |
| `.goals-list`, `.goal-row` | Estilos reservados à futura listagem; ausentes do HTML atual. |
| `.goal-heading`, `.goal-progress`, `.goal-actions` | Estilos da versão preenchida, reservados para a integração futura. |
| `.completed` | Indicador de metas alcançadas com menor destaque visual. |
| `.status`, `.purple`, `.blue`, `.green`, `.red` | Aparência de estados e cores sem regras de classificação. |
| `--tone`, `--tint` | Cor de destaque e fundo suave de cada estado. |

`disabled` mantém os controles sem ação; os únicos destinos novos são links HTML de navegação entre Metas e Dashboard. Detalhes em [Metas/RESUMO.md](Metas/RESUMO.md).

Escopo: Home1, Cadastro, Login e Dashboard. IDs, classes e nomes de campos HTML não são variáveis JavaScript; estão separados abaixo.

## JavaScript da Home

O script está no final de `Home1/app/index.html`.

| Nome | Função |
| --- | --- |
| `themeButton` | Referência ao botão que alterna o tema. |
| `light` | Booleano retornado pela alternância da classe `light-theme`; indica se o tema claro está ativo. |
| `link` | Parâmetro do `forEach`; representa cada link do menu e permite marcar a opção ativa. |

## Variáveis CSS

São propriedades personalizadas, acessadas com `var(--nome)`.

| Nome | Local | Função |
| --- | --- | --- |
| `--bg` | Home | Cor do fundo, alterada no tema claro. |
| `--text` | Home | Cor principal do texto, alterada no tema claro. |
| `--muted` | Home e Cadastro | Cor dos textos secundários; cada página define seu próprio valor. |
| `--line` | Home | Cor das bordas e divisórias, alterada no tema claro. |
| `--purple` | Home e Cadastro | Cor roxa de destaque; cada página define seu próprio valor. |
| `--surface` | Home | Cor das superfícies, alterada no tema claro. |
| `--max` | Home | Largura máxima do conteúdo: 1420px. |
| `--bar` | Home, atributo style do HTML | Altura proporcional de cada barra do gráfico ilustrativo. |
| `--ink` | Cadastro | Cor escura dos textos dos cartões e campos. |

## Cadastro: campos e acesso demo

Os IDs `nome`, `empresa`, `email`, `responsavel`, `cargo`, `senha` e `confirmacao` associam os campos aos labels; não são variáveis JavaScript. O atributo `name="tipo"` agrupa a escolha nativa do perfil.

O antigo `cadastro.js` não é usado pelas páginas. A versão atual carrega `app/cadastro-demo.js` nos cadastros pessoal e corporativo, por autorização do usuário para um acesso temporário ao Dashboard.

| Nome | Tipo | Responsabilidade |
| --- | --- | --- |
| `botao` | Variável JavaScript | Referência ao controle com `data-cadastro-demo`. |
| `data-cadastro-demo` | Atributo HTML | Identifica o botão que o script habilita e acompanha. |
| `cadastrarConta()` | Função assíncrona | Simulação sem leitura ou persistência dos campos; ponto de substituição pela futura API. |
| `modo` | Propriedade do resultado simulado | Identifica `demonstracao`; não é uma sessão ou permissão. |
| `abrirDashboard()` | Função | Navega para `../../Dashboard/app/index.html`. |

O evento `click` aguarda a simulação e redireciona; `pageshow` reabilita o botão ao retornar pelo histórico. O acesso demo não valida nem cria conta. Mostrar senha e documentos permanecem desativados.

## Login: campos e verificação de contas

O input de ID login agora recebe e-mail. login, senha, formulario, entrar, mostrarSenha e mensagem referenciam elementos da tela. O estado disabled do botão substitui a variável enviando. AbortSignal.timeout limita a espera; resposta e dados representam o retorno HTTP e JSON.

No backend, contas.buscarPorEmail consulta Pessoal/Corporativo usando parâmetros. Config/banco.js cria e reutiliza pool a partir das variáveis DB_HOST, DB_PORT, DB_USER, DB_PASSWORD e DB_NAME. O controller compara a senha com bcrypt; senhaCorreta indica a conferência, não uma sessão. Não há persistência de credenciais no navegador.

Guia atual: [Login/ETAPA-2.md](Login/ETAPA-2.md).

## Dashboard: propriedades CSS e estrutura

| Nome | Responsabilidade |
| --- | --- |
| `--bg`, `--text`, `--muted` | Cores do fundo e dos textos. |
| `--line`, `--purple`, `--surface` | Divisórias, destaque roxo e superfícies. |
| `--sidebar` | Largura da barra lateral, adaptada por breakpoint. |
| `--gutter` | Espaçamento horizontal principal. |
| `.app-shell`, `.workspace` | Estrutura geral e área de conteúdo. |
| `.hero-art` | Fundo ilustrativo do banner a partir da referência. |
| `.dashboard-grid` | Grade responsiva de cards. |
| `.empty-card`, `.placeholder-card` | Orientação inicial e espaços decorativos vazios. |
| `.button`, `.button-outline` | Aparência dos CTAs; os dois acionadores abrem o pop-up. |

As classes e IDs HTML são seletores, não variáveis JavaScript. O Dashboard ainda não tem lógica própria de dados, criação ou autenticação.

Resumos e próximos passos: [CONTINUIDADE.md](CONTINUIDADE.md).


## Metas — janela de criação

- `goalDialog`: dialog nativo de ausência de dashboards.
- `openGoalDialog`: botão superior que abre a janela; habilitado após registrar eventos.
- `[data-close-goal-dialog]`: X e Cancelar; Escape é nativo.
- `.goal-dialog`, `.dialog-heading`, `.dialog-body`, `.dialog-info`, `.dialog-footer`: composição visual responsiva.
- `.dashboard-empty-art`: ilustração SVG decorativa, sem dados.

## Equipe — apresentação estática

Sem variáveis JavaScript ou eventos próprios. `.team-content` delimita a página; `.team-filters` e `.team-filter` apresentam filtros desativados; `.teams-grid` organiza a grade; `.team-card` representa a preview; `.team-members` e `.member-avatars` mostram exemplos de membros; `.team-enter` e `.team-more` são ações futuras. `--team-accent` e `--team-tint` controlam cores decorativas por equipe, não estados de negócio.


## Dashboard — pop-up de criação

| Nome | Responsabilidade |
| --- | --- |
| `dialog`, `triggers`, `opener` | Janela, acionadores e retorno do foco. |
| `fileInput`, `dropzone` | Seleção nativa e área de arraste local. |
| `selectedFile`, `fileName`, `fileError` | Nome e mensagem de formato inválido. |
| `previewMessage`, `initialMessage` | Placeholder e aviso de leitura indisponível. |
| `clearSelection()`, `selectFile(files)` | Limpeza e filtro de extensão; sem leitura/envio. |
| `dashboard-name`, `dashboardName` | ID e name do campo de nome, sem processamento. |
| `[data-open-dashboard-dialog]`, `[data-close-dashboard-dialog]` | Abertura e fechamento. |
| `.create-dashboard-dialog`, `.dashboard-dropzone`, `.is-dragging` | Layout isolado e estado visual de arraste. |

Criar dashboard segue desativado. Sem estado persistente, sessão, upload ou parsing. Unificar arquivo do input e do drop antes da integração.


## Perfil — interface e estado local

Perfil/app/perfil.js: profile contém nome, email, telefone, nascimento (YYYY-MM-DD), cargo, empresa e setor. FormData lê somente o formulário de perfil; data-profile identifica saídas textuais, data-initials o avatar. Editor usa hidden e aria-expanded; feedback usa role=status. Nenhum dado é enviado ou persistido. Equipes/participação são exemplos fixos. CSS próprio complementa Dashboard/style/style.css; a imagem de referência não é um asset de execução.


## Dashboard individual / Power BI — 15/10/2026 (vigente)

Escopo corrigido pelo usuário: somente tela estática em HTML/CSS, sem novas funções, sem Node, sem SDK, sem integração e sem JavaScript nesta página. A imagem de referência orienta a composição, adaptada à identidade existente.

Arquivos: Dashboard/app/dashboard-pbi.html e Dashboard/style/dashboard-pbi.css. Abrir o HTML diretamente para conferir. Marca, sidebar, cabeçalho e fonte reutilizam os recursos do Dashboard. Botões Visualizar, Salvar dashboard e ferramentas permanecem desativados. Links HTML de navegação apontam às páginas já existentes. O pop-up e seu script foram restaurados ao estado anterior; não conduzem automaticamente à nova tela.

Contexto: conversa Dashboards tela, https://chatgpt.com/c/6ab326ff-5888-83e9-bd70-549b1e303cd8. Fluxo futuro previsto: nome + arquivo → painel individual → editor de relatório da ferramenta integrada → visualizar/salvar. A proposta de construir um assistente próprio Dados/Indicadores/Revisão foi superada para esta versão.

Esta tela representa a futura versão do DataSeeker com Power BI integrado, mas NÃO existe conexão funcional. powerbi-container é somente um ponto de montagem HTML reservado; seu conteúdo atual é ilustrativo, não o editor nativo nem uma reprodução exata garantida. Não lê arquivos, não transfere nome, não salva e não cria dashboards. Nenhum novo .ejs, controller ou rota.

Dados fixos: receitas mensais 32/38/40/42/46/50 mil = 248 mil; despesas 22/25/28/30/32/35 mil = 172 mil; resultado 76 mil. Atendimentos 320/240/140 são exemplos independentes. Nome do dashboard, nome do arquivo e identificação da conta são ilustrativos.

Para uma etapa futura, mediante pedido: preparar o modelo semântico no Power BI, definir permissões e licenciamento/capacidade, obter tokens pelo backend e substituir a área ilustrativa pelo relatório incorporado. Implementar carregamento/erro, modos de edição/visualização, salvar com confirmação real e persistir referências. Nenhuma dessas etapas foi implementada agora. No produto mantém-se Dashboard; a área de criação visual corresponde tecnicamente ao editor de relatório. Workspace organiza os itens, não é o editor.

Referência técnica consultada: https://learn.microsoft.com/en-us/javascript/api/overview/powerbi/create-edit-report-embed-view .


### Acesso ao exemplo — 15/10/2026

Adicionado o link Visualizar exemplo no pop-up de criação. Abre dashboard-pbi.html sem preencher nome ou selecionar arquivo. É somente navegação HTML; não valida, envia, cria ou salva dados. Criar dashboard continua desativado.
````
