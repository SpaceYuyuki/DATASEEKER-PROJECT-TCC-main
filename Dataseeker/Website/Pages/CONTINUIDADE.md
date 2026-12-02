# DataSeeker — continuidade

Estado consolidado em 04/11/2026. Para os registros de entregas anteriores, consulte [atualizações](../../docs/ATUALIZACOES.md). Os registros históricos não substituem este estado.

## Iniciar e estudar

Na pasta Dataseeker, com MySQL ativo: `npm start` ou `node app.js` (somente um). Abra `http://localhost:3000/login`. O `.env` é carregado por `app.js`; use `.env.example` como modelo sem divulgar segredos. Para instalar dependências: `npm ci`. Para parar: Ctrl+C. Backend alterado exige reinício.

Estude primeiro [Login/ROTEIRO-ESTUDO.md](Login/ROTEIRO-ESTUDO.md), depois [ETAPA-3](Login/ETAPA-3.md) e [banco](../../database/RESUMO.md). As etapas 1 e 2 são históricas.

## Onde estamos

| Seção | Pronto | Provisório ou pendente |
| --- | --- | --- |
| [Home](Home1/RESUMO.md) | Apresentação, tema e navegação. | Gráficos ilustrativos; divergência de duplicação/caminho documentada. |
| [Cadastro](Cadastro/RESUMO.md) | Grava conta pessoal/corporativa com hash; retorna ao Login. | Confirmação de e-mail, convites e documentos jurídicos. |
| [Login](Login/RESUMO.md) | Sessão MySQL, alternância de contas, proteção e Sair. | Recuperação de senha e administração. |
| [Dashboard](Dashboard/RESUMO.md) | Central vazia, pop-up de arquivo e exemplo visual de relatório. | Leitura, criação, persistência, Sheets e Power BI reais. |
| [Metas](Metas/RESUMO.md) | Estado vazio e pop-up sem dashboards. | Consulta, CRUD, cálculo, alertas e detalhamento. |
| [Equipe](Equipe/RESUMO.md) | Um card e tela interna navegável. | Membros ilustrativos; vínculos, consultas, filtros e gestão. |
| [Perfil](Perfil/RESUMO.md) | Exibição da conta ativa e menu de contas. | Edição, senha e acessos desativados; participação ilustrativa. |
| [Contato](Contato/RESUMO.md) | Formulário abre rascunho de issue no GitHub. | Canais fictícios; não grava chamado no MySQL. |
| Manual | Item de navegação desativado. | Tela/conteúdo ainda não implementados. |

## Caminhos efetivamente usados

Caminhos abaixo partem de Dataseeker. Os aliases redirecionam ao HTML; a proteção ocorre antes de servir as páginas privadas.

| Entrada | Destino |
| --- | --- |
| `/` | `app/views/projetos/home.html` |
| `/login` | `Website/Pages/Login/app/index.html` |
| `/cadastro` | `app/views/projetos/cadastro.html` |
| `/dashboard` | `app/views/projetos/dashboard.html` |
| `/metas` | `app/views/projetos/meta.html` |
| `/equipe` | `app/views/projetos/equipe.html` |
| `/perfil` | `app/views/projetos/perfil.html` |
| Entrar na equipe | `app/views/projetos/equipe-detalhes.html` |
| Contato | `app/views/projetos/contato.html` |

Existem páginas paralelas em Website/Pages. Não presumir que editar essas páginas altera o destino dos aliases. A existência atual de duas Homes diverge do registro de 19/10; a revisão não altera código nem resolve essa duplicação. `file://` não valida autenticação; usar o servidor.

## Próximas etapas

1. Definir o formulário que alimentará Sheets, os vínculos de equipe/projeto/planilha/relatório no MySQL e as permissões. Priorizar etapas pequenas e explicações curtas.
2. Definir a modalidade de incorporação/licenciamento do Power BI e a estratégia de atualização. IDs locais/externos identificam registros; não concedem autorização de API.
3. Adaptar o fluxo visual existente à direção Sheets/Power BI. O seletor local de Excel/CSV ainda existe no código, mas não determina sozinho a arquitetura futura.
4. Integrar consultas autorizadas, diferenciando carregamento, erro, acesso negado e ausência real de dados. Depois implementar criação e demais ações aprovadas.
5. Metas seguem dashboard → indicador → meta → acompanhamento → relatório/alerta. Uma meta pertence a um dashboard; um dashboard pode ter várias metas. Alertas automáticos por prazo/completude são a direção aprovada; limites, fórmulas e frequência continuam pendentes.

## Conferência manual

Cadastrar → confirmar no Login → entrar → recarregar Dashboard → abrir Perfil. Adicionar outra conta pelo menu, entrar com ela e alternar entre as contas já autenticadas. Sair encerra todas as contas da sessão; tentar URL privada deve levar ao Login. Conferir também abertura/fechamento dos pop-ups, navegação da Equipe e rascunho de Contato sem publicar a issue durante uma simples conferência.

Os testes anteriores estão registrados no histórico. Nesta revisão foram conferidos documentos, destinos e referências de arquivos; não foram repetidos testes de navegador ou MySQL.

## Padrões

Preservar fonte, cores e composição da Home/cadastros; tags HTML em linhas próprias, dois espaços de indentação e propriedades CSS separadas. Não criar EJS. Manter o resumo de cada seção, este roteiro, variáveis e registro de atualizações coerentes. Não tratar exemplos como dados reais nem consultar/alterar `coisas velhas` como implementação ativa.

## 10/11/2026 — Busca de dashboards

Pronto: busca autenticada por nome no cabeçalho de /dashboard, resultados com ícone e estados de carregamento/ausência/erro; versão paralela de Dashboard usa os mesmos JS/CSS. Provisório: adaptador lê apenas objetos marcados de teste em Metas, sem mudança no esquema. Dashboard fantasma criado (id_meta 1) e mantido para teste manual do usuário. Remoção somente após autorização explícita; preservar busca. Catálogo real e permissões por vínculo ainda precisam ser integrados, sem nomes fixos na interface. Testes HTTP e consulta real aprovados; conferência visual pelo usuário pendente. Detalhes e comandos em Website/Pages/Dashboard/RESUMO.md e database/RESUMO.md.

## Correção da execução da busca — 10/11/2026

Confirmado: Dashboard fantasma já persistido em Metas, id_meta 1, e encontrado pela consulta real. A instância na porta 3000 retornava HTTP 404 para /auth/dashboards: processo antigo sem carregar a nova rota. Reiniciar o Node após adicionar rotas; atualizar o navegador. Não duplicar o registro nem criar outra tabela. Retirados tests/dashboards.test.cjs, database/dashboard-fantasma.cjs, script npm test:busca e a injeção de catálogo exclusiva do teste. Busca e registro mantidos. Remoção do registro ainda depende da autorização após teste.

## Etapa concluída — 10/11/2026

Usuário confirmou o funcionamento da busca e autorizou a remoção do fantasma. Excluído somente o registro id_meta 1, com nome Dashboard fantasma, marcador Dashboard teste e id_projeto 0. Retirados o campo teste da resposta, o sufixo visual de teste e o marcador exclusivo do fantasma na consulta. Os auxiliares de criação/remoção e teste já haviam sido excluídos. Nenhum ícone/HTML exclusivo ficou na página: o ícone de resultado é genérico da busca.

Preservados campo, CSS, JS, rota autenticada e consulta parametrizada. O adaptador provisório agora aceita registros marcados ROLE = Dashboard e id_projeto = 0 em Metas; não há nenhum dashboard criado por esta entrega. Não converte metas comuns em dashboards. Quando o catálogo real for implementado, substituir este adaptador e aplicar os vínculos/permissões da conta. Criação real continua pendente. O estado sem resultados após a remoção é esperado. Este registro substitui as pendências anteriores de teste e autorização de remoção.

## Retomada — EJS, 19/11/2026

Paramos após concluir a renderização de Dashboard e Metas pelo EJS. Ambas as rotas exigem autenticação e recebem o nome da conta ativa.

O Dashboard já utiliza os includes de cabeçalho e menu lateral. Metas ainda possui esses blocos diretamente em `app/views/projetos/meta.ejs`.

### Ajustes identificados para a retomada

1. Em `meta.ejs`, remover a referência antiga `../components/metas-modal.js`. Manter somente `/app/views/components/metas-modal.js`, pois atualmente existem duas referências ao script.

2. Em `dashboard.ejs`, trocar o caminho `../components/criar-dashboard.js` por `/app/views/components/criar-dashboard.js`.

### Próxima etapa combinada

Reaproveitar os includes de cabeçalho e menu lateral em Metas.

Antes de compartilhar o menu, tornar o destaque da página atual dinâmico: o arquivo `menu-lateral.ejs` ainda mantém Dashboards fixo como ativo.

Ao incluir o cabeçalho compartilhado em Metas, acrescentar também o CSS e o JavaScript da busca, para que o campo funcione nessa tela.

### Pendências posteriores

- Impedir que o servidor estático entregue diretamente os arquivos `.ejs`; as páginas devem ser acessadas pelas rotas de renderização.
- Atualizar e executar os testes, incluindo acesso autenticado, redirecionamentos antigos e proteção das páginas.
- Atualizar as referências documentais antigas que ainda apresentam Dashboard e Metas como arquivos HTML ativos.

Continuar em etapas pequenas, com explicação e teste manual após cada mudança.

# DataSeeker — continuidade em 22/11/2026

## Ponto exato de parada

A busca de Metas está integrada no código atual. O problema de mensagem de Dashboard foi identificado como duas implementações JavaScript executadas sobre o mesmo campo; a versão antiga foi removida. A simulação final do arquivo real encontrou um listener e somente /auth/metas no contexto metas, com “Nenhuma meta encontrada.” quando a resposta é vazia.

A próxima etapa funcional combinada é **implementar a busca de Equipes** e depois continuar a migração seletiva para EJS. A central de Equipes já é equipe.ejs e já inclui o cabeçalho; não repetir essa conversão como se estivesse pendente. Falta a pesquisa própria e a análise das demais páginas.

Os relatórios também servem para estudar: explicar responsabilidade, entrada, saída, relações entre arquivos, motivo das escolhas e como verificar. A referência técnica de cada função está nos links ao final.

## Estado que a próxima sessão deve encontrar

| Área | Pronto | Provisório ou pendente |
| --- | --- | --- |
| EJS | Dashboard, Metas e central Equipe com conta autenticada e includes. | Selecionar próximas páginas; fechar entrega direta das fontes .ejs. |
| Busca de Metas | Cabeçalho parametrizado, script único, /auth/metas e consulta autorizada. | Confirmar experiência no navegador com sessão e dados reais já existentes. |
| Modal de Metas | HTML e metas-modal.js existem. | Repor o carregamento do script em meta.ejs; hoje o acionador fica desativado. |
| Busca de Dashboard | Campo, interface e rota funcionais. | Substituir adaptador legado por catálogo e acesso reais. |
| Equipes | /equipe, equipe.ejs, menu correto e acesso ao HTML interno. | Busca de equipes; lista, membros e detalhes ainda ilustrativos. |
| Banco | Dashboard, Equipe_Membros e FK Metas-Dashboard aplicados na sessão. | Provisionamento reproduzível; regra final para campos legados e novos cadastros. |
| Testes | Verificações dirigidas de renderização e busca realizadas. | Corrigir expectativas antigas em login.test.cjs e pages.test.cjs e executar novamente. |
| Organização | Análise documentada em REVISOES.md. | Refatoração ainda não executada; definir e aplicar uma mudança por vez. |

## Ordem de retomada

1. Conferir este checkpoint no repositório ativo, sem usar cópias de preparação como implementação atual. Verificar a data dos arquivos e possíveis alterações posteriores do usuário.
2. Resolver as regressões registradas: carregar uma única vez /app/views/components/metas-modal.js em meta.ejs e conferir abertura, X, Cancelar, Escape e retorno do foco. Restringir também a entrega estática de templates .ejs, mantendo as rotas renderizadas.
3. Em /metas, com uma conta já existente, digitar parte de um nome. Na aba Network, deve haver somente /auth/metas?q=..., nunca /auth/dashboards no mesmo evento. Conferir vazio, carregamento, erro, limpar, Escape e clique fora. Se não houver metas acessíveis cadastradas, o vazio é válido; não criar dados fictícios por conveniência.
4. Implementar a pesquisa de Equipes no modo didático: consulta autorizada, rota própria e configuração explícita da tela. A participação em Equipe_Membros é o vínculo disponível a analisar; a regra de listar equipes e eventuais permissões de gestão precisam ser conferidas com o domínio antes de criar novas regras. A regra de acesso às Metas já está definida e não deve ser perguntada novamente.
5. Ao ligar Equipes, alinhar o contrato: contexto equipes, GET /auth/equipes?q=..., resposta { equipes: [...] } e mensagens de equipes. Estes nomes são o plano de implementação, não endpoints já existentes. O script atual só aceita dashboards/metas; mudar somente o include deixaria o campo desativado.
6. Atualizar os testes para rotas renderizadas, compatibilidade das URLs antigas, busca por contexto e proteção dos recursos. Corrigir a expectativa, sem enfraquecer a autenticação para fazer o teste passar.
7. Fazer o inventário EJS abaixo e escolher a próxima conversão de acordo com benefício e dependências. Não renomear todos os HTMLs automaticamente.
8. Atualizar resumo, continuidade, guia da função alterada, verificações e revisões após a etapa. Manter propostas separadas de implementações.

## Avaliar quais arquivos realmente precisam virar EJS

Uma página é candidata quando precisa de dados renderizados no servidor ou de componentes de interface compartilhados. EJS não é pré-requisito para fetch, login ou CSS. Não transformar JavaScript, CSS, imagens, SQL ou Markdown em EJS.

| Arquivo atual | Decisão para a análise seguinte | Motivo e dependências |
| --- | --- | --- |
| app/views/projetos/dashboard.ejs | Já convertido; manter. | Renderização autenticada e includes. |
| app/views/projetos/meta.ejs | Já convertido; manter. | Busca de metas e componentes comuns. |
| app/views/projetos/equipe.ejs | Já convertido; completar busca. | A central já usa os dois includes. |
| app/views/projetos/equipe-detalhes.html | Candidato prioritário; avaliar antes de converter. | Repete cabeçalho/menu. Uma versão real precisa identificar e autorizar a equipe, não apenas renomear o arquivo. |
| app/views/projetos/perfil.html | Candidato forte; avaliar. | Conta ativa já vem de /auth/eu; EJS ajudaria a compartilhar componentes, não habilitaria edição automaticamente. |
| app/views/projetos/contato.html | Candidato opcional. | Reuso do layout; o formulário atual abre um rascunho GitHub e pode continuar estático. |
| app/views/projetos/home.html e Website/Pages/Home1/app/index.html | Resolver duplicação antes de decidir. | A rota / aponta para o primeiro; há decisão histórica de Home única. Não eleger/excluir sem revisar os links. |
| app/views/projetos/cadastro.html, pessoal.html e corporativo.html | HTML suficiente no estado atual. | Os formulários já funcionam via API. Converter só se houver benefício concreto de componentes/dados. |
| Website/Pages/Login/app/index.html | HTML suficiente no estado atual. | É o Login efetivamente usado; não existe login.html em app/views/projetos. |
| Website/Pages/Dashboard/app/dashboard-pbi.html | Prévia; avaliar junto do fluxo real de BI. | Gráficos fixos não viram integração Power BI por mudar a extensão. |
| Demais cópias HTML em Website/Pages | Classificar como página ativa, compatibilidade ou prévia antes de migrar. | Ainda são servidas/navegáveis; não presumir que são arquivos mortos. |

Para cada candidata, registrar URL atual, origem dos dados, componente a reutilizar, política de acesso, caminho do template e aliases a manter. Depois conferir assets, scripts, IDs SVG, destaque do menu, nome da conta e publicação estática. Atualizar a linha da tabela para aprovado, adiado ou dispensado, com motivo.

## Rotas e arquivos efetivos

| Entrada | Comportamento atual |
| --- | --- |
| /dashboard | exigirConta → render projetos/dashboard com nome da conta. |
| /metas | exigirConta → render projetos/meta com nome da conta. |
| /equipe | exigirConta → render projetos/equipe com nome da conta. |
| /app/views/projetos/dashboard.html | Redireciona para /dashboard; o arquivo não é o template atual. |
| /app/views/projetos/meta.html | Redireciona para /metas. |
| /app/views/projetos/equipe.html | Redireciona para /equipe. |
| /perfil | Redireciona ao HTML protegido de Perfil. |
| /login | Redireciona ao Login em Website/Pages. |
| / | Redireciona à Home em app/views/projetos. |

Não navegar para o caminho do arquivo .ejs. O navegador pede uma rota; o servidor renderiza o template e entrega HTML.

## Critérios de conclusão e limites

Busca integrada não significa criação, edição, exclusão, cálculos ou listagem principal integrados. Resultados atuais não abrem o detalhamento. Metas legadas sem nome/vínculo não aparecem na consulta nova. A permissão da meta é herdada do dashboard: criador pessoal/corporativo ou membro da equipe vinculada.

metas-vinculos.sql já foi executado. SQL salvo não é carregado automaticamente pelo Node nem por outro arquivo SQL. A nova tabela Dashboard ainda não é utilizada pelo adaptador de pesquisa de dashboards. Não executar novamente os scripts como tentativa de corrigir uma mensagem de interface.

A conferência final usou contas e sessões simuladas para HTTP local; não modificou a base real. Os dois testes existentes falharam por expectativas antigas, e a experiência visual autenticada final não foi repetida por automação. Detalhes em [verificações](../../docs/VERIFICACOES-2026-11-22.md).

## Documentação para estudar e manter

- [Resumo geral](../../RESUMO.md): entregas, estado e limites.
- [EJS](../../app/views/projetos/EJS-RESUMO.md): renderização e componentes.
- [Dashboard](../../app/views/projetos/DASHBOARD-RESUMO.md), [Metas](../../app/views/projetos/METAS-RESUMO.md) e [Equipe](../../app/views/projetos/EQUIPE-RESUMO.md): responsabilidade de cada módulo.
- [Busca](../../app/views/components/BUSCA-RESUMO.md): eventos, fetch, temporizadores e resultados.
- [Banco](../../database/RESUMO.md): tabelas, vínculos e consulta.
- [Revisões](../../docs/REVISOES.md): organização e correções propostas.

Continuar em passos pequenos, explicando as linhas novas. Preservar visual, HTML com dois espaços e CSS em linhas separadas. EJS está autorizado de forma gradual; COISAS VELHAS permanece fora do escopo.

## Organização dos arquivos — 23/11/2026

Primeiro consulte o [mapa de localização](../../docs/ORGANIZACAO.md) e os guias junto das telas. Organização documental pronta; duplicatas de páginas preservadas porque ainda têm URLs/links ativos. Nenhum EJS novo. Retomada funcional: corrigir modal de Metas e publicação de fontes EJS, confirmar pesquisa autenticada, implementar busca própria de Equipes e atualizar testes. Consolidação das árvores e refatoração das buscas continuam etapas separadas. Não executar novamente migrações SQL já aplicadas.

## 26/11/2026 — Retomada de Home e tema compartilhado

Implementação concluída e verificada em prévia local isolada: as duas Homes usam o mesmo tema das 11 entradas internas, incluindo equipe interna e prévia Power BI. Login e cadastros foram preservados; Manual continua sem página. Não foram criados EJS nem alterados SQL, autenticação ou rotas.

Para estudar: leia o [guia do tema](../../app/views/components/TEMA-RESUMO.md), depois tema.js e tema.css. A chave dataseeker-tema pertence ao navegador/origem; script síncrono no head evita aplicar a preferência somente após a página aparecer. Eventos storage e pageshow relêem o estado atual; Login/Cadastro não precisam carregar o tema para preservar a escolha ao retornar às telas internas.

Verificado: 10 testes focados passaram com node --test --test-isolation=none tests/tema.test.cjs. Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Retomada: revisar as pendências funcionais anteriores descritas abaixo.

Permanecem separadas desta entrega as pendências anteriores: carregamento do script do modal no template de Metas, busca própria de Equipe, publicação estática de fontes EJS e atualização das expectativas antigas dos testes de rotas. As suítes antigas e o MySQL real não foram testados novamente nesta etapa.


## Correção da captura da Home — 26/11/2026

Esclarecimento do usuário: usar exatamente a segunda captura enviada, da tela real, e não uma reconstrução em HTML/CSS. Substituída a miniatura nas duas Homes por `/assets/dashboard-captura-home.png`, copiada integralmente do PNG anexado. Imagem responsiva, proporção 1351 × 649 preservada, sem recorte ou filtros; a captura permanece escura também no tema claro, pois suas cores fazem parte do arquivo original. Removidos HTML, símbolos exclusivos e CSS da miniatura descartada.

Este registro substitui a descrição anterior da prévia recriada e de sua adaptação de cores ao tema. As demais seções da Home e o tema compartilhado continuam como implementados. Arquivo original e cópia conferidos por SHA-256; nenhuma imagem gerada nesta correção.


## Logos originais por tema — 26/11/2026

Corrigida a marca nas páginas com tema compartilhado: `tema.js` escolhe `/assets/logobranca.png` no escuro e `/assets/logopreta.png` no claro para todas as imagens de marca, incluindo cabeçalho, menu e rodapé. São os arquivos existentes do projeto, sem edição da imagem. Removido o filtro CSS que escurecia a logo branca e apagava os detalhes roxos. A escolha acompanha o mesmo fluxo de tema, inclusive recarga, outras abas e Voltar/Avançar, sem novo armazenamento ou controlador. Login/cadastro e a captura original da Home permanecem preservados.


## Polimento dos cabeçalhos — 27/11/2026

Retirada a barra de pesquisa de Perfil e Contato, incluindo a versão paralela de Perfil em Website/Pages. Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
