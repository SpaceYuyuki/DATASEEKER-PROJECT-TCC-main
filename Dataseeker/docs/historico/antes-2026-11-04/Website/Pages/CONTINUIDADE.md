# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/CONTINUIDADE.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
### Iniciar o servidor (02/11/2026)

Com o MySQL ativo, abra um terminal na pasta Dataseeker e execute **npm start** ou **node app.js** (apenas um deles). O app.js carrega o .env ao lado dele e usa Config/express.js. Abra http://localhost:3000/login. Para parar o servidor antes de iniciar outro, use Ctrl+C no terminal em que ele está rodando.

## Estado vigente — autenticação concluída (27/10/2026)

Revisão de legibilidade: Login/Cadastro compartilham prepararFormularioAuth, reduzindo seus três scripts de 96 para 79 linhas. Começar o estudo por [Login/ROTEIRO-ESTUDO.md](Login/ROTEIRO-ESTUDO.md); não usar as etapas históricas como implementação vigente. Funcionalidades e proteção mantidas.

Cadastro pessoal/corporativo, comparação de hash, sessão MySQL, logout, expiração, CSRF, limites de tentativas e proteção de HTMLs privados implementados. Removido o acesso demo que pulava login. Contas reais têm somente o papel user; não há concessão de administração por cargo. API /auth/eu retorna apenas a própria conta. Os módulos internos continuam ilustrativos.

Guia principal: Website/Pages/Login/ETAPA-3.md (caminho a partir de Dataseeker). Ele explica a ordem de leitura, rotas, responsabilidades, testes, mudanças no banco e preparação de produção. Iniciar com npm start; conferir com npm test e npm run test:login:mysql. Registros antigos que descrevem Login/Cadastro apenas visuais ou sem sessão são históricos e estão superados.

## Atualização vigente — Login, etapa 2 (27/10/2026)

Verificação de contas implementada e testada no MySQL local cadastros_DS. O e-mail é consultado em Pessoal/Corporativo e a senha é comparada com o hash. Frontend simplificado; sessão e acesso protegido continuam pendentes. Os registros anteriores de Login somente visual ou resposta 501 estão superados.

Testes automatizados passaram com banco simulado e real. Os registros temporários foram desfeitos; a base permanece sem contas. A interface mostrou corretamente a recusa de conta inexistente. Não houve alteração do esquema nem execução do database.sql antigo.

Guia de estudo: Website/Pages/Login/ETAPA-2.md (a partir da raiz Dataseeker). Comandos: npm ci, npm start, npm run test:login e npm run test:login:mysql. Node 22.9+; .env configurado localmente e ignorado pelo Git. Próxima etapa: sessão/logout e proteção; o cadastro real também precisa gravar hashes antes do uso normal.

# DataSeeker — continuidade das telas

## Onde estamos

| Seção | Situação | Resumo |
| --- | --- | --- |
| Home | Interface e navegação para cadastro e Login. | [Home1/RESUMO.md](Home1/RESUMO.md) |
| Login | Login e senha, interações visuais e acesso independente ao Dashboard demo; sem autenticação. | [Login/RESUMO.md](Login/RESUMO.md) |
| Cadastro | Três interfaces e botão demo que abre o Dashboard. | [Cadastro/RESUMO.md](Cadastro/RESUMO.md) |
| Dashboard | Estado vazio e pop-up com nome/arquivo local; leitura e geração pendentes. | [Dashboard/RESUMO.md](Dashboard/RESUMO.md) |
| Metas | Estado vazio com quatro indicadores zerados e CTA único no topo; sem lógica funcional. | [Metas/RESUMO.md](Metas/RESUMO.md) |
| Equipe | Preview com uma equipe de exemplo (Análise de Dados); controles internos desativados. | [Equipe/RESUMO.md](Equipe/RESUMO.md) |

## Sequência recomendada

1. Revisar as telas atuais contra as referências aprovadas, mantendo tags em linhas separadas e indentação consistente.
2. Seguir o fluxo vigente: nome + arquivo Excel/CSV → leitura/prévia → indicadores → dashboard/visualização. Definir tecnologia de análise/BI e associação; Power BI não é requisito fixo e Databricks é uma alternativa ainda não aprovada.
3. Integrar leitura/prévia ao pop-up implementado e desenvolver configuração e visualização individual. Manter Metas como módulo separado.
4. Integrar Login e cadastros com API, banco e sessão. A interface de Login está pronta; definir o identificador aceito antes da integração. Substituir o acesso demo explicitamente; não confundir navegação com autenticação.
5. Integrar dados reais e permissões do Dashboard; só habilitar ações e links quando seus destinos estiverem implementados.
6. Conferir os fluxos pessoal e corporativo, sessão expirada, erros da API, estado vazio e adaptação para celular.

Essa sequência orienta a continuidade; decisões ainda pendentes devem ser alinhadas com Kaique e Lorenzo. Não tratar sugestões iniciais superadas como requisitos aprovados.

## Padrões a preservar

Metas segue o estado de descanso de 30/09/2026: sem banner ou painel de alertas recentes, painel vazio e quatro indicadores zerados; Metas alcançadas tem menor destaque. A sidebar de Dashboard e Metas contém Dashboards, Metas, Equipe / Perfil, Contato, Manual. Projetos e Dados foram retirados da navegação. Próxima etapa nessa seção: revisar campos, indicadores, condições e estados com base no fluxo dashboard existente → indicador → meta → acompanhamento → relatório/alerta. Criar, editar, excluir, calcular progresso e emitir notificações continuam pendentes; o pedido atual não autoriza implementar essa lógica.

- HTML, CSS e JavaScript; sem EJS ou outro mecanismo de templates.
- Tags uma abaixo da outra, dois espaços por nível e propriedades CSS em linhas separadas.
- Coerência de fonte, cores, marca, botões e espaçamentos entre as páginas.
- Separar interface, simulação e integração real. Não apresentar conteúdo ilustrativo como dados reais.
- Atualizar o resumo da seção e [VARIAVEIS.md](VARIAVEIS.md) quando funções, campos ou responsabilidades mudarem.

## Conferência manual rápida

Abra a Home, clique em Começar agora, escolha cada perfil e use Acessar Dashboard (demo). Confira o retorno à Home pela marca. Revise desktop, largura intermediária e celular. O botão demo não precisa de dados ou aceite de termos; não use credenciais reais para testar a simulação.

Na Home, Entrar abre `Login/app/index.html`. Confira os campos obrigatórios, mostrar/ocultar senha, a mensagem provisória ao entrar com dados fictícios, Cadastre-se e o demo sem preencher campos. O Login reutiliza o CSS e os assets de Cadastro; mantenha a estrutura de pastas.

No Dashboard, Metas abre a nova página; Dashboards retorna ao painel. Confira os quatro indicadores zerados e o painel vazio em desktop e celular. Todos os controles de gestão e avisos em Metas são visuais, sem cálculos ou eventos.

O relatório de uma meta será o detalhamento daquele acompanhamento. Definir seu desenho, as regras de progresso e a periodicidade dos alertas antes da integração. A remoção de Dados da navegação não elimina as fontes de dados do fluxo; a remoção de Projetos não resolve, por si só, a associação dos dashboards.

Metas: o painel vazio substitui as linhas ilustrativas. Na integração, distingui-lo de carregamento, falha e ausência de dashboards. Com metas reais, usar a listagem em linhas prevista; manter apenas Criar nova meta no topo.

### Pop-up de Metas

Criar nova meta abre a versão visual sem dashboards (30/09/2026). X, Cancelar e Escape fecham a janela. Criar meu primeiro dashboard em Metas permanece desativado; sua ligação ao Dashboard aguarda integração. Apenas abrir/fechar foi implementado; consultar disponibilidade de dashboards e montar o formulário de personalização são etapas futuras. Alertas automáticos por prazo e completude substituem condições manuais. Ver Metas/RESUMO.md.

## Equipe — continuidade

A central aprovada foi implementada em 01/10/2026. Navegar por Dashboard/Metas → Equipe. Aprovar a tela interna, os estados de descanso e os fluxos de criação antes de avançar. Filtros e Entrar ainda são visuais. Login, rotas em Node.js e camada DAO são trabalho futuro anunciado, sem implementação nesta etapa.



## Dashboard — criação em pop-up (02/10/2026)

Os dois CTAs abrem o mesmo dialog. Conferir nome, seleção/remoção de Excel ou CSV, X/Cancelar/Escape e retorno do foco. Sem leitura, upload ou persistência; prévia e geração aguardam integração. Ver Dashboard/RESUMO.md.


## Perfil — 02/10/2026

Tela e edição local prontas: acessar Perfil pela sidebar; testar Editar → Salvar/Cancelar/Escape e recarregar para restaurar o exemplo. Sem API ou persistência; senha e acessos desativados. Antes de integrar Node.js/DAO, definir campos editáveis, autorização dos vínculos empresariais, validação de e-mail e estados de carregamento/erro. Ver Perfil/RESUMO.md.


## Integração Node/EJS — 15/10/2026 (vigente)

Estrutura Node do ZIP incorporada sem remover telas. EJS e express-load mantidos por pedido explícito do usuário, substituindo a restrição anterior ao EJS. Após revisão, a Home recebida permanece HTML sem controller nem renderização EJS; as páginas existentes continuam em Website/Pages. Abrir a Home HTML diretamente, sem iniciar servidor. Rotas de Home retiradas; demais rotas da integração anterior mantidas; autenticação, DAO e persistência continuam pendentes. Consulte [resumo da integração](../../RESUMO.md).


### Correção de escopo da Home — 15/10/2026

Retirados o controller de renderização, as rotas de Home e o registro HTML como EJS que haviam sido acrescentados por iniciativa do assistente. Mantidas as configurações EJS do ZIP. A Home abre diretamente como HTML, sem servidor.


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



## Organização de diretórios — 19/10/2026

A Home principal está em Website/Pages/Home1/app/index.html, junto das demais páginas. A cópia recebida na integração foi movida de app/views/projetos/home.html para references/integracao/home-recebida/home.html, apenas como referência histórica. Seu conteúdo e os caminhos relativos foram preservados. A pasta projetos vazia foi retirada. Home1 mantém o nome para preservar todos os links existentes. Nenhuma alteração visual, funcional, de configuração ou de rotas.

O arquivo tests/pages.test.cjs é uma verificação de desenvolvimento adicionada na integração: executado por npm test, confere páginas, links, recursos e respostas de rotas. Não é uma página nem é carregado por elas. Os arquivos .gitkeep são marcadores para versionar pastas vazias, sem lógica executável. Ambos foram preservados; esta organização não acrescenta testes nem funcionalidades.


### Decisão final: uma única Home — 19/10/2026

Por pedido explícito do usuário, a cópia histórica references/integracao/home-recebida/home.html e seu resumo foram excluídos. A única Home da aplicação é Website/Pages/Home1/app/index.html, preservada sem alterações. Os registros anteriores de duas versões ou de cópia histórica estão superados. Nenhum link, estilo ou comportamento foi alterado.


### Revisão da organização — 19/10/2026

Texto de planejamento Controllers/controllers.txt movido, sem alterações, para app/controllers/controllers.txt, junto da estrutura atual de controllers. Pasta antiga vazia retirada. Demais arquivos da aplicação mantidos em seus locais; nenhuma modificação de código, configuração ou caminhos internos.

Comparação da Home excluída no Git com Website/Pages/Home1/app/index.html: HTML equivalente após normalizar caminhos e espaços; JavaScript inline idêntico após normalizar quebras de linha; CSS equivalente, com diferença apenas de quebras de linha. Não havia funcionalidade exclusiva a migrar. A exclusão não incluiu migração de funções.

## Equipe — ajuste de exemplo em 23/10/2026

Mantido somente o card Análise de Dados. Na integração futura, substituir esse exemplo pela listagem autorizada; não usar a quantidade do mockup original como requisito.

## Correção do caminho de Equipe — 23/10/2026

A rota /equipe aponta para app/views/projetos/equipe.html. Removidos os cinco cards excedentes desse arquivo, mantendo somente Análise de Dados. As alterações anteriores em Website/Pages/Equipe não atualizavam essa rota. Conferir sempre o destino em app/routes/pages.js antes de editar telas. Nenhuma lógica ou estilo alterado.


## Visão geral interna da equipe — 23/10/2026

Implementada em app/views/projetos/equipe-detalhes.html, com static/equipe-detalhes.css. Entrar em app/views/projetos/equipe.html leva à nova tela. Dashboards, metas, resumo e atividade em descanso; membros são exemplos da referência. Links internos são âncoras, sem novas funcionalidades ou rotas. Guia vigente completo: app/views/projetos/EQUIPE-RESUMO.md. Os direcionamentos antigos que dizem que a tela interna ainda não existe estão superados. Pastas coisas velhas não foram utilizadas nem alteradas.


## Login — etapa 1 (27/10/2026)

Implementada a comunicação do formulário existente com POST /auth/login. A rota usa express.json, chama app/controllers/auth.js e valida presença e tipo de Login/Senha. Dados válidos recebem 501 com aviso de autenticação pendente; não há banco, hash, sessão ou proteção dos dashboards nesta etapa. O frontend mostra carregamento, impede envios repetidos e trata falhas de comunicação. GET /login e o demo existentes foram preservados. Sem alterações de layout ou arquivos históricos.

Executar npm ci e npm start na raiz Dataseeker, abrir http://localhost:3000/login e usar dados fictícios. Testes específicos: npm run test:login. Roteiro de estudo: Website/Pages/Login/ETAPA-1.md. Próxima etapa: definir o identificador e integrar consulta da conta/comparação do hash. O comportamento anterior de somente exibir um aviso local no Login está superado.



02/11/2026 — Dashboard: corrigido o enquadramento da arte no banner. A faixa reproduz apenas os monitores da referência, sem mostrar parte do botão da seção seguinte.

## Menu de contas — 02/11/2026

Pronto nas telas internas. Para conferir, entre na primeira conta, abra o menu, adicione outra pelo Login e alterne entre elas. Confira a permissão e a indicação de conta atual. Sair encerra toda a sessão. A lista expira com a sessão e não guarda senhas no navegador.

O login comum e o login pelo menu preservam as contas já autenticadas na sessão vigente. A inicial do cabeçalho e a do Perfil vêm do nome da conta ativa. Após atualizar o backend, reinicie o processo Node para carregar esta correção.

## Contato

Tela interna disponível pelo item Contato do menu lateral. Os campos motivo e detalhamento abrem um rascunho de issue no GitHub. E-mail, telefone e LinkedIn exibem dados fictícios identificados na tela. Consulte Contato/RESUMO.md.
````
