# Revisões do código e da organização — 22/11/2026

## Escopo e como usar este relatório

Análise do repositório ativo C:/REPOSITORIOGITHUB/DATASEEKER-PROJECT-TCC/Dataseeker. Foram inventariados 77 arquivos de código/configuração textual (JS/CJS, HTML/EJS, CSS, SQL e package.json), excluindo node_modules, .git, referências e histórico documental. Pastas COISAS VELHAS/coisas velhas não foram utilizadas.

Também foram lidos documentos vigentes e a memória das decisões. Foram examinados configuração, autenticação, rotas, DAOs, scripts de interface, dependências entre páginas e os testes relacionados; houve verificações dirigidas de execução, não teste completo de todos os comportamentos.

Este é um relatório de **revisões propostas**, não uma lista de refatorações já feitas. As localizações e linhas são do fechamento e podem mudar depois. Evidências de execução estão em [VERIFICACOES](VERIFICACOES-2026-11-22.md). Não houve alteração de código ou de banco na elaboração deste relatório.

Prioridades:

- P1: corrigir antes de ampliar a integração ou utilizar dados reais no trecho afetado.
- P2: próxima organização/manutenção.
- P3: melhoria a avaliar conforme necessidade.

A ordem não substitui a sequência didática combinada; correções pequenas podem preceder a busca de Equipes.

## Pedido do usuário: desorganização de funções relacionadas

Muitos arquivos estão espalhados e a organização do conjunto pode melhorar, mesmo que cada arquivo não esteja individualmente no lugar errado.

O exemplo explícito é separar a pesquisa de Dashboard e Metas em arquivos identificáveis por função, incluindo Equipes na próxima etapa. O objetivo é facilitar localização, entendimento e alteração do comportamento correto.

Esse pedido não implica copiar o mesmo mecanismo inteiro para cada página. A proposta é separar configuração e inicialização específicas, mantendo uma parte comum para comportamentos realmente compartilhados.

O formato final deve ser definido e explicado antes de executar a reorganização.

## Correções e riscos observados — P1

### REV-01 — Entrega direta do código-fonte EJS

**Local:** Config/express.js, linhas 26–31, e app/views/projetos/*.ejs.

O helper publico aplica exigirConta e depois express.static à pasta inteira de projetos. As rotas renderizadas funcionam, mas uma conta autenticada pode pedir /app/views/projetos/meta.ejs, dashboard.ejs ou equipe.ejs e receber o texto-fonte.

Confirmado por HTTP local com conta simulada. Não houve evidência de acesso anônimo a esses templates.

**Proposta:** impedir a entrega estática de templates e documentação de servidor. Manter somente os HTMLs legados necessários por lista explícita ou mover os templates para área que não é publicada. Evitar um bloqueio que deixe passar extensões/codificações equivalentes.

**Conferir:** rotas EJS continuam 200 autenticadas; arquivos-fonte não são entregues; HTMLs públicos e compatibilidade continuam funcionando.

**Status:** pendente.

### REV-02 — Catálogo de Dashboard continua sem autorização por registro

**Local:** app/routes/dashboards.js:11 e app/infra/dashboards.js:5–10.

A rota passa req.conta, mas o DAO recebe apenas termo e consulta marcadores na tabela Metas sem filtro de criador/equipe. A tabela Dashboard nova não é usada.

É uma limitação já assumida do adaptador; a sessão obrigatória não resolve a autorização do catálogo.

**Proposta:** substituir o adaptador por consulta à tabela adequada com acesso da conta. A regra de metas já implementada serve como referência do vínculo, sem duplicar SQL sem revisão.

**Conferir:** contas diferentes, tipos com IDs numéricos iguais, criador, membro e ausência de acesso. Não inserir dados privados no adaptador legado.

**Status:** provisório, antes de dados reais.

### REV-03 — Modal de Metas deixou de carregar o script

**Local:** app/views/projetos/meta.ejs:127 e :301–306; app/views/components/metas-modal.js:5–21.

O botão começa disabled e é habilitado pelo script do modal. O template final carrega somente auth-api.js, sessao.js e buscar-dashboards.js.

O dialog existe, mas metas-modal.js não é solicitado. A evidência atual prevalece sobre o teste manual de uma versão anterior.

**Proposta:** restaurar uma única inclusão do script por caminho absoluto, com defer.

**Conferir:** botão habilitado, abertura, X, Cancelar, Escape e foco devolvido. Busca continua consultando apenas metas.

**Status:** regressão pendente.

### REV-04 — Busca de Equipes consulta o tipo errado

**Local:** app/views/projetos/equipe.ejs:125, cabecalho.ejs:1 e buscar-dashboards.js:7–12.

A central usa o cabeçalho sem contexto, que assume dashboards. Não há /auth/equipes. O contexto explícito equipes é rejeitado pelo script atual.

Confirmado por renderização e HTTP 404 do endpoint planejado.

**Proposta:** implementar o fluxo completo de equipes e a consulta autorizada; exigir contexto explícito nas páginas migradas para evitar herança silenciosa.

**Conferir:** texto acessível, placeholder, endpoint, chave JSON e filtro de conta concordam.

**Status:** próxima funcionalidade combinada.

### REV-05 — Suíte de navegação desatualizada após EJS

**Local:** tests/login.test.cjs:45 e tests/pages.test.cjs:18.

Os testes esperam resposta direta dos arquivos HTML antigos; as rotas atuais fazem redirecionamento para URLs curtas. As duas suítes falharam nesses pontos.

A execução padrão também encontrou spawn EPERM; modo sem isolamento permitiu observar as falhas reais.

**Proposta:** testar explicitamente o alias e depois o destino autenticado/anônimo; acrescentar os contratos das três telas e a não publicação de .ejs. Testes de autorização de busca devem verificar registros, não só status.

**Conferir:** suíte aprovada sem relaxar middleware ou ocultar 302 esperado.

**Status:** pendente.

### REV-06 — Modelo de Metas ainda permite dados incompatíveis com a regra aprovada

**Local:** database.sql:41–52 e database/metas-vinculos.sql:52–54.

nome_meta e id_dashboard aceitam NULL, embora a regra de negócio exija meta vinculada a dashboard. id_projeto continua NOT NULL, sem tabela Projeto implementada no SQL.

A pesquisa exclui metas sem dashboard por INNER JOIN; isso não resolve criação, dados antigos ou a obrigação de projeto.

**Proposta:** antes do CRUD, inventariar dados existentes e definir migração de conteúdo, obrigatoriedade e destino de id_projeto. Não preencher vínculos com IDs fictícios.

**Conferir:** inserções válidas/inválidas, integridade e compatibilidade de dados existentes.

**Status:** transição de esquema, não corrigida.

## Organização de arquivos e responsabilidades — P2

### REV-07 — Duas árvores de páginas permanecem servidas e divergem

**Local:** app/views/projetos e Website/Pages; Config/express.js:31–43.

As duas árvores não são apenas backup: o servidor publica ambas com políticas de acesso.

Dashboard principal é EJS; a cópia Website mantém cabeçalho/menu próprios e o link da prévia Power BI. Metas e Equipe em Website não recebem as mesmas melhorias do template principal.

A Home também existe nos dois lugares, apesar da decisão histórica de Home única.

**Proposta:** montar mapa página → URL → arquivo canônico → compatibilidade/prévia. Consolidar uma seção por vez, ajustando links e redirecionamentos antes de desativar cópias. Não excluir por semelhança de nome ou por uma memória antiga.

**Conferir:** todas as entradas, inclusive Login e Entrar na equipe.

**Status:** pendente de decisão por arquivo.

### REV-08 — Arquivos relacionados à busca têm nome de uma única tela

**Local:** buscar-dashboards.js, static/buscar-dashboards.css, data-busca-dashboard e .busca-dashboard.

O nome sugere Dashboard, mas o comportamento já atende Metas. Isso dificulta encontrar a função correta e favorece alterações cosméticas sem mudança do fluxo.

**Proposta:** combinar nomes neutros da parte compartilhada com arquivos específicos de Dashboard/Metas/Equipes. Mudar seletor, CSS, templates e referências em conjunto, mantendo uma inicialização por campo.

**Conferir:** um listener e um endpoint por digitação.

**Status:** pedido organizacional registrado, não implementado.

### REV-09 — Separar configuração por função sem multiplicar o mecanismo

**Local:** buscar-dashboards.js, especialmente escolha de tipo/mensagens e tratamento de eventos.

**Proposta concreta para avaliar:** um arquivo comum com espera, cancelamento, renderização e fechamento; arquivos próprios que informam endpoint, tipo e mensagens.

A página carrega o comum e a sua inicialização, em ordem explícita. Não é necessário criar classes, uma camada genérica extensa ou três cópias do mesmo script. Documentar a relação entre os arquivos.

**Conferir:** comportamento equivalente, nenhum carregamento duplicado, caminho previsível para estudar cada função.

O episódio de duas implementações no mesmo campo é um exemplo real de por que a inicialização precisa ser clara.

**Status:** proposta, estrutura final ainda não aprovada/aplicada.

### REV-10 — Scripts de navegador estão dentro de views/components

**Local:** app/views/components e Config/express.js:24.

views contém templates de servidor e scripts públicos de cliente, enquanto static contém CSS. Website/Componentes tem apenas planejamento textual.

A organização atual funciona, mas os nomes não separam execução no servidor e no navegador.

**Proposta:** avaliar mover scripts públicos para uma área já publicada, por exemplo static/js, com subpastas pequenas por função. Manter EJS em views e SQL em database. Não criar uma nova árvore public em paralelo sem necessidade.

**Conferir:** src de todos os HTMLs/templates, aliases e testes; nunca publicar app/infra ou configuração para acomodar um caminho.

**Status:** proposta.

### REV-11 — Recursos duplicados entre static e Website

**Evidência:** cadastro.css, criar-dashboard.css, equipe.css, home.css, meta.css e perfil.css correspondem às cópias em Website/Pages quando normalizadas quebras de linha e espaços nas extremidades.

metas-modal.js e cadastro-demo.js têm cópias byte a byte iguais nas duas árvores. Outros pares, como criar-dashboard.js, não foram considerados iguais por hash; não presumir equivalência.

**Proposta:** escolher uma fonte única para o recurso ativo e trocar referências das páginas ainda mantidas antes de retirar a cópia.

**Conferir:** visual responsivo e todas as URLs; a análise de hash não autoriza exclusão automática.

**Status:** candidatos à consolidação.

### REV-12 — CSS de estrutura comum depende do nome Dashboard

**Local:** static/dashboard.css e páginas de Metas/Equipe/Perfil/Contato.

Esse arquivo contém tokens, sidebar, topbar, navegação e conta, além de conteúdo específico do Dashboard. As outras telas dependem dele para sua estrutura.

static/auth.css também altera seletores de conta; a ordem de carregamento importa.

**Proposta:** separar uma base pequena de layout/tokens e estilos da página, preservando os valores aprovados. Não redesenhar o visual durante a extração.

**Conferir:** comparação visual em desktop/celular, menu, conta e sobreposições.

**Status:** proposta.

### REV-13 — HTML repetido além dos dois partials

**Local:** perfil.html, contato.html, equipe-detalhes.html e Website/Pages; símbolos SVG repetidos no início dos templates EJS.

Cabeçalho/menu ainda são copiados nos HTMLs e o conjunto de símbolos permanece em cada template. Isso aumenta o risco de atualizar um link/ícone em uma tela e esquecer outra.

**Proposta:** aplicar a matriz EJS de CONTINUIDADE e extrair somente os fragmentos com ganho real. Um partial de símbolos pode ser avaliado, incluindo-o uma vez por documento; não criar IDs duplicados.

**Status:** dependente da seleção de páginas, não conversão automática.

### REV-14 — Mistura de validação, HTTP e SQL nas rotas de negócio

**Local:** app/routes/metas.js, dashboards.js e controllers/auth.js.

Auth possui controller separado; buscas pequenas mantêm validação/resposta na rota e SQL no DAO. Isso não está intrinsecamente errado, mas a convenção muda entre módulos e pode ficar difícil de seguir quando crescer.

**Proposta:** manter a solução simples enquanto pequena; se os handlers crescerem, extrair controllers de negócio com o mesmo padrão. Compartilhar uma validação de termo somente quando a duplicação passar a causar manutenção real. Não criar camadas vazias por simetria.

**Status:** orientação de manutenção.

### REV-15 — Rotas de negócio estão no namespace auth

**Local:** /auth/metas e /auth/dashboards.

São consultas de domínio protegidas por autenticação; o prefixo pode induzir a pensar que pertencem ao fluxo de login.

Não é conflito de rota observado nem a causa da mensagem errada.

**Proposta:** avaliar namespace de API para recursos de negócio em uma etapa futura, com aliases temporários e atualização de fetch/testes/documentos. Não renomear endpoints no meio da busca de Equipes sem plano de compatibilidade.

**Status:** sugestão de clareza, prioridade menor dentro de P2.

### REV-16 — Carregamento automático dificulta enxergar a ordem

**Local:** Config/express.js:20, express-load de routes e infra.

Os DAOs de busca são importados diretamente, enquanto o carregador também percorre infra. A ordem de registro de middlewares como o Cache-Control de /auth fica menos explícita para quem estuda o código.

**Proposta:** conferir o uso das propriedades injetadas pelo loader; avaliar registro explícito das rotas quando isso simplificar o projeto. Não concluir sem inspeção que a biblioteca ou a injeção são dispensáveis.

**Conferir:** ordem, erros, sessão e todos os endpoints.

**Status:** proposta.

### REV-17 — Migrações não possuem histórico de aplicação

**Local:** database.sql, database/metas-vinculos.sql e database/auth-sessoes.sql.

O esquema inicial fica na raiz e os complementos na pasta, o que é permitido, mas não há mecanismo registrando o que foi aplicado. Os arquivos não importam uns aos outros e não podem ser repetidos livremente.

A dúvida ocorrida nesta sessão é um efeito concreto dessa organização.

**Proposta:** documentar a ordem inicial e distinguir instalação nova de atualização; depois avaliar nomes sequenciais e tabela de migrações.

A migração desta sessão já está aplicada e não deve ser executada novamente.

**Conferir:** instalação em base descartável e atualização de uma base existente, sem usar dados reais para experimentar.

**Status:** documentação atualizada; automação pendente.

### REV-18 — Identidade é escrita no EJS e depois novamente no cliente

**Local:** cabecalho.ejs:37 e sessao.js:54–68.

O template escreve nome; o cliente depois substitui por Olá, nome!, empresa e inicial. Isso não é prova de erro funcional, mas cria duas fontes para o formato da saudação.

sessao.js continua necessário para contas, avatar, troca e logout.

**Proposta:** definir qual camada monta cada parte, preservando atualização após troca de conta e retorno à página. Não retirar /auth/eu sem repor essas responsabilidades.

**Conferir:** primeira pintura, recarregamento, alternância e restauração da aba.

**Status:** proposta.

### REV-19 — Script de sessão presume todos os elementos

**Local:** sessao.js:1–5 e :72.

painel.querySelector e listeners são usados sem conferir a presença dos elementos. As telas atuais com esse script possuem o painel, mas uma conversão parcial pode gerar erro antes da interação.

**Proposta:** inicializar o componente somente quando o conjunto necessário existir, com seletores locais e mensagem técnica apropriada em desenvolvimento.

**Conferir:** página com e sem o componente e inclusão uma única vez.

**Status:** melhoria preventiva baseada no contrato atual.

### REV-20 — Scripts sem referências atuais e planejamento antigo misturado

**Local:** app/views/components/perfil.js, cadastro-demo.js e cópia; app/controllers/pages.js, controllers.txt, Config/CONFIG.txt e Website/Componentes/components.txt.

Não foram encontradas referências a perfil.js ou cadastro-demo.js nos HTMLs/EJS/JS ativos inventariados.

perfil.js implementa edição local de exemplo, atualmente desativada nas telas; cadastro-demo.js apenas redireciona. pages.js em controllers é comentário.

Os textos de planejamento descrevem ideias antigas, incluindo papéis numerados que não correspondem ao controle implementado.

**Proposta:** classificar cada item como compatibilidade, material de estudo, planejamento superado ou remoção candidata. Buscar chamadas externas e histórico antes de excluir. Não reativar edição fictícia do Perfil por existir um script pronto.

**Status:** candidatos, não removidos.

### REV-21 — Formatação e caminhos precisam de convenção consistente

**Local:** partials/menu-lateral.ejs, cabecalho.ejs, includes de equipe.ejs/meta.ejs e routes/pages.js.

Há indentações herdadas de páginas completas, atributos desalinhados, espaços inconsistentes em chamadas de função e muitas linhas vazias.

Caminhos de assets alternam absolutos e relativos profundos; os relativos atuais podem funcionar por normalização da URL, mas dificultam prever a resolução.

**Proposta:** formatar arquivos alterados com tags em linhas próprias, dois espaços e CSS em propriedades separadas. Preferir caminhos de assets coerentes com os prefixos publicados. Separar formatação de mudança de comportamento para facilitar revisão.

**Status:** orientação aprovada de estilo, aplicação ainda incompleta.

## Melhorias funcionais e observabilidade — P2/P3

### REV-22 — Estado visual vazio não vem da consulta

**Local:** meta.ejs e equipe.ejs; componentes de resultados.

Indicadores zerados, ausência de dashboards e card de equipe são fixos. A busca pode encontrar um registro enquanto a tela principal continua mostrando zero; isso é uma diferença de integração, não necessariamente falha da pesquisa.

**Proposta:** integrar consulta principal com estados distintos de carregamento, vazio, erro e sem acesso quando essa etapa for autorizada. Não inferir cardinalidades do HTML.

**Conferir:** pesquisa, lista e indicadores baseados no mesmo conjunto autorizado.

**Status:** pendência funcional conhecida.

### REV-23 — Resultados ainda são apenas texto

**Local:** buscar-dashboards.js:71–84 e painel role=status em cabecalho.ejs.

Os itens não são links e não há seleção por teclado. Isso corresponde ao que foi implementado; não anunciar abertura de metas/dashboards.

Há anúncio acessível de status, mas não uma combobox completa.

**Proposta:** somente quando houver rota de detalhe autorizada, definir resultados navegáveis e comportamento de teclado/foco adequado. Se continuar lista informativa, manter a semântica simples.

**Status:** funcionalidade futura, P3.

### REV-24 — Observabilidade limitada de erros

**Local:** Config/express.js:45–49 e catch da busca.

O servidor transforma a maioria das exceções em 503 com texto genérico e não registra a causa nesse handler. Isso protege detalhes do cliente, mas dificulta distinguir erro de template, SQL ou programação, como no início da migração.

O frontend também usa mensagem geral para status diferentes de 401.

**Proposta:** registrar categoria/contexto técnico no servidor sem senhas, cookies ou texto sensível; distinguir status quando houver erro conhecido. Não mandar stack/SQL ao navegador.

**Conferir:** falha de banco, template ausente e erro de formato com respostas e logs apropriados.

**Status:** melhoria P2.

### REV-25 — Desempenho de pesquisa precisa ser medido

**Local:** infra/metas.js:15–26 e índice idx_metas_dashboard_nome.

LOCATE faz busca por trecho. Um índice (id_dashboard, nome_meta) não garante uma procura eficiente por qualquer trecho de nome, especialmente com autorização por OR/EXISTS.

Não foi executado teste de carga nem EXPLAIN nesta revisão.

**Proposta:** medir com volume e plano representativos antes de alterar a estratégia. O limite 20 controla resposta, mas não garante que poucas linhas sejam examinadas. Avaliar índices de participação pelos caminhos efetivamente usados.

**Status:** hipótese de desempenho a medir, P3.

### REV-26 — Cadastro de contas possui duplicidade transversal só na aplicação

**Local:** infra/contas.js:23–59 e database.sql.

O DAO usa trava/transação e verifica e-mail nas duas tabelas, mas o esquema não possui uma restrição única atravessando Pessoal/Corporativo.

Escritas externas que não usem esse caminho podem introduzir ambiguidades; buscarPorEmail recusa resultados duplicados.

**Proposta:** preservar a proteção atual, documentar importações/escritas externas e avaliar modelo de contas unificado somente se o domínio justificar. Não reestruturar autenticação como efeito colateral da busca.

**Status:** limitação conhecida, P3.

### REV-27 — Dependências e runtime precisam de finalidade explícita

**Local:** package.json e .env.example.

As dependências package e sql não tiveram require encontrado nos arquivos de código inventariados. Isso as torna candidatas à revisão, não prova suficiente de remoção.

O projeto usa process.loadEnvFile e depende de uma versão compatível de Node; a indicação está no ambiente de exemplo, mas package.json não fixa engines.

**Proposta:** conferir scripts/uso transitivo e arquivo de lock antes de retirar pacotes; documentar/validar runtime suportado. Uma revisão de vulnerabilidades requer execução própria e não foi feita neste fechamento.

**Status:** pendente de análise de dependências, P3.

### REV-28 — Documentação antiga contradizia a migração atual

**Local:** RESUMO.md, CONTINUIDADE.md, resumos de seções e textos de planejamento.

Havia instruções de não criar EJS, destinos .html de telas já convertidas e ausência de consulta em Metas.

Os relatórios deste fechamento passam a registrar o estado atual. Os textos anteriores devem permanecer identificados como histórico. Um texto antigo ou memória de teste anterior não deve sobrepor o arquivo atual.

**Proposta:** aplicar os relatórios e manter um índice com autoridade clara de resumo, continuidade, guia técnico e revisão pendente. Não duplicar a explicação completa em todos os documentos.

**Status:** atualização documental preparada; aplicação no repositório pelo usuário pendente.

## Estrutura possível para discutir, não implementada

| Responsabilidade | Local a manter ou avaliar |
| --- | --- |
| Configuração e conexão | Config, sem scripts de instalação misturados. |
| URLs e handlers | app/routes; controllers somente quando agregarem clareza. |
| SQL/acesso a dados | app/infra. |
| Autenticação/autorizações reutilizáveis | app/middlewares. |
| Templates e fragmentos de servidor | app/views/projetos e app/views/partials. |
| Busca comum e componentes de navegador | Avaliar static/js/compartilhado. |
| Inicialização de cada pesquisa | Avaliar static/js/dashboard, metas e equipes. |
| CSS comum e específico | Separação gradual dentro da área estática atual. |
| Esquema e atualizações de banco | database, com ordem e histórico explícitos. |
| Estudos e continuidade | Guias próximos da função, resumos das seções e docs de revisão. |

Não há necessidade de mudar todos os diretórios de uma vez. A organização atual dos DAOs, middleware e templates já oferece separações úteis.

Preservar essa parte e reduzir as ambiguidades reais é mais seguro e mais fácil de estudar do que uma reestruturação total.

## Sequência sugerida de aplicação

1. Corrigir modal, entrega de fontes e expectativas de navegação; conferir Metas sem duplicação.
2. Implementar busca de Equipes com autorização e contexto completo.
3. Escolher formato da separação de buscas; aplicar um módulo por vez com teste de um listener/endpoint.
4. Selecionar próximas páginas EJS usando a matriz de CONTINUIDADE.
5. Consolidar árvores e recursos somente depois de mapear URLs e referências.
6. Evoluir esquema, catálogo real e consultas principais em etapas próprias.

Para cada revisão aplicada, registrar data, arquivos, decisão, validação e eventual ponto ainda provisório. Marcar esta lista como resolvida somente depois da implementação e conferência, não apenas por ter escrito a proposta.

## Organização dos arquivos — 23/11/2026

REV-07: mapa de entradas e cópias concluído em [ORGANIZACAO](ORGANIZACAO.md); consolidação física ainda pendente. REV-20: os quatro TXT de planejamento foram classificados e movidos para [histórico de planejamento](historico/planejamento-original/RESUMO.md); scripts remanescentes preservados. Relatório de verificações reposicionado e índice acrescentado. REV-08/09/10/11 continuam propostas, não refatorações executadas. REV-01/02/03/04 continuam pendentes conforme leitura atual. Os testes de REV-05 não foram repetidos.
