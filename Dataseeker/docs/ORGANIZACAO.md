# Onde encontrar cada parte do DataSeeker

Conferência de arquivos e rotas em 23/11/2026. Este mapa descreve o código existente; não é uma nova arquitetura. As duas árvores de páginas vieram das etapas de protótipo e integração Node e continuam publicadas. Uma cópia publicada não deve ser tratada como backup descartável.

## Páginas e relatórios próximos do código

| Seção | Entrada atual → arquivo (a partir da raiz) | Guia junto da tela |
| --- | --- | --- |
| Home | `/` → `app/views/projetos/home.html` | [Home](../app/views/projetos/HOME-RESUMO.md) |
| Cadastro | `/cadastro` → `app/views/projetos/cadastro.html`; links para `pessoal.html` e `corporativo.html` | [Cadastro](../app/views/projetos/CADASTRO-RESUMO.md) |
| Login | `/login` → `Website/Pages/Login/app/index.html` | [Login](../Website/Pages/Login/RESUMO.md) |
| Dashboards | `/dashboard` → `app/views/projetos/dashboard.ejs` | [Dashboard](../app/views/projetos/DASHBOARD-RESUMO.MD) |
| Metas | `/metas` → `app/views/projetos/meta.ejs` | [Metas](../app/views/projetos/METAS-RESUMO.MD) |
| Equipes | `/equipe` → `app/views/projetos/equipe.ejs` | [Equipe](../app/views/projetos/EQUIPE-RESUMO.md) |
| Equipe interna | `/app/views/projetos/equipe-detalhes.html` | [Equipe](../app/views/projetos/EQUIPE-RESUMO.md) |
| Perfil | `/perfil` → `app/views/projetos/perfil.html` | [Perfil](../app/views/projetos/PERFIL-RESUMO.md) |
| Contato | `/app/views/projetos/contato.html` | [Contato](../app/views/projetos/CONTATO-RESUMO.md) |
| Exemplo Power BI | `/Website/Pages/Dashboard/app/dashboard-pbi.html` | [Dashboard em Pages](../Website/Pages/Dashboard/RESUMO.md) |

Os três antigos endereços `dashboard.html`, `meta.html` e `equipe.html` em projetos são redirecionamentos, sem arquivos HTML físicos correspondentes. EJS monta HTML no servidor; não é um novo tipo de formulário. A pasta projetos é o nome histórico do conjunto de telas, não prova de um módulo Projetos implementado.

## Por que existem dois cadastros?

`cadastro.html` e `Website/Pages/Cadastro/app/index.html` são entradas paralelas para escolher o tipo de conta. Já `pessoal.html` e `corporativo.html` são formulários diferentes, portanto necessários ao fluxo atual. Cada árvore aponta para seus próprios HTMLs e caminhos de CSS/imagens. O servidor publica explicitamente as duas. Não há necessidade conceitual de manter duas implementações da mesma tela, mas retirá-las exige antes consolidar links e compatibilidade. Nesta organização, foram mantidas para preservar o funcionamento.

O mesmo cuidado vale para Home, Dashboard, Metas, Equipe e Perfil em Website/Pages. Essas cópias não recebem automaticamente mudanças dos templates principais. Login ainda tem sua entrada principal em Website/Pages; Contato só tem relatório nessa árvore. Não mover a pasta Pages inteira nem classificá-la inteira como antiga.

## Responsabilidade das pastas

| Local | O que procurar |
| --- | --- |
| `Config` | Configuração do Express, conexão com MySQL e sessão; não guarda o banco em execução. |
| `app/routes` | URLs e respostas; as buscas pequenas validam o termo aqui. |
| `app/controllers` | Fluxo de autenticação; não representa os papéis numéricos do planejamento antigo. |
| `app/middlewares` | Verificação da sessão e da conta. |
| `app/infra` | Consultas SQL/DAO; execução no servidor. |
| `app/views/projetos` | Telas atuais e seus guias. |
| `app/views/partials` | Cabeçalho e menu EJS compartilhados no servidor. |
| `app/views/components` | JavaScript executado no navegador, apesar do nome da pasta views. |
| `static` e `assets` | CSS e imagens da árvore integrada. |
| `Website/Pages` | Login, versões paralelas, prévia Power BI e resumos por seção. |
| `database` | Scripts complementares e [guia do banco](../database/RESUMO.md). |
| `tests` | Testes de desenvolvimento; não são carregados nas páginas. |
| `docs` | Mapa, revisões e registros gerais. `docs/historico` preserva documentos anteriores. |

`database.sql` permanece na raiz: é um script inicial legado, citado pelos guias, e não é carregado automaticamente por Node. `database/metas-vinculos.sql` complementa o esquema; `auth-sessoes.sql` documenta sessões. Não são três bancos duplicados. `references/integracao/database-original.sql` é referência histórica. Nenhum SQL foi executado nesta organização.

## Como estudar sem ler tudo de uma vez

Comece pelo guia da tela na tabela. Depois siga rota → template → partial → script do navegador → rota da API → DAO. [EJS](../app/views/projetos/EJS-RESUMO.MD) explica renderização e includes; [Busca](../app/views/components/BUSCA-RESUMO.MD) explica debounce, cancelamento e respostas.

Os RESUMO de cada seção continuam sendo o registro das entregas; CONTINUIDADE é a fila de retomada; VARIAVEIS é consulta de conceitos; REVISOES reúne problemas e propostas. Os documentos não precisam conter cópias integrais uns dos outros. Os complementos desta organização apontam para os guias locais e preservam integralmente os textos existentes.

## O que foi organizado

- O relatório de 22/11 que estava sem extensão dentro de `docs/historico/antes-2026-11-04` passou para [VERIFICACOES-2026-11-22.md](VERIFICACOES-2026-11-22.md), destino que os guias já citavam.
- Textos de planejamento de Config, controllers, Pages e Componentes foram reunidos em [planejamento original](historico/planejamento-original/RESUMO.md), sem alterar seu conteúdo. Não são implementação vigente.
- Foram acrescentados guias junto de Home, Cadastro, Perfil e Contato, um índice de telas, orientação dos partials e referências curtas nas seções existentes.
- Foi criado o [índice dos relatórios de 22/11](INDICE-RELATORIOS-2026-11-22.md), que já era citado mas não estava no destino esperado.

## O que continua pendente

Consolidação das duas árvores exige uma etapa própria com redirecionamentos e testes; não foi aplicada. Renomear/dividir busca e mover JS para static/js também permanecem propostas: o mecanismo compartilhado atual evita duplicação e está documentado. Não foi criado EJS nem alterado HTML, CSS, JS, configuração ou SQL.

Permanecem observáveis no código: ausência do script do modal em meta.ejs, contexto de Dashboard em Equipe, ausência de /auth/equipes, publicação estática de fontes EJS e adaptador provisório de dashboards. Detalhes em [REVISOES](REVISOES.md). As falhas de testes de 22/11 são registros anteriores, não testes repetidos nesta organização.
