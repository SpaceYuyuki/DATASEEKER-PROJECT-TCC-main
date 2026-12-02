# Atualizações e histórico

## 04/11/2026 — consolidação documental

Revisados resumo geral, continuidade, variáveis e os oito resumos de seções, além da tela interna de Equipe. Atualizados guia e roteiro de autenticação com múltiplas contas; criado guia do banco com tabelas, campos, hash, transação/trava, sessões, restrições e limites do SQL legado. Incorporada a direção aprovada em 29/10 para MySQL + Sheets + Power BI, separada da implementação visual existente.

Corrigidas descrições de login demo, ausência de sessão, edição local do Perfil e tela interna de Equipe inexistente. Registrados Contato via rascunho GitHub e caminhos efetivos das rotas. A divergência entre a decisão de Home única e os dois arquivos atuais permanece explicitamente pendente; nenhuma tela/rota foi modificada.

Conferência: leitura do código, destinos e referências locais dos documentos atuais. Não foram executados testes de aplicação, alterações SQL, consultas a contas ou publicação. Os resultados de testes das entregas antigas permanecem atribuídos àquelas datas.

## Linha do tempo resumida

| Data/registro | Entrega ou decisão |
| --- | --- |
| 23–25/09 | Dashboard e Login visuais; acesso demo posteriormente removido. |
| 28–30/09 | Revisão de Metas, estado vazio e modal sem dashboards. |
| 01–02/10 | Equipe, Perfil visual e pop-up de Dashboard. Edição local do Perfil posteriormente desativada. |
| 15/10 | Estrutura Node e exemplo visual de Power BI, sem integração real de BI. |
| 19/10 | Organização de diretórios e decisão de Home única; há divergência no código atual. |
| 23/10 | Uma equipe de exemplo e visão geral interna. |
| 27/10 | Etapas 1–3 da autenticação, testes registrados e revisão de legibilidade/roteiro. |
| 29/10 | Direção aprovada: MySQL para sistema/vínculos, Sheets para fonte analítica e Power BI para relatórios. |
| 02/11 | Início por npm start/node app.js e ajuste do banner documentados. |
| Observado em 04/11 | Menu de múltiplas contas e Contato já implementados; não se atribui data de implementação sem registro conclusivo. |

## Documentos anteriores

As versões substituídas estão em [histórico anterior à revisão](historico/antes-2026-11-04/INDICE.md), preservadas integralmente como texto dentro de blocos. Links/caminhos antigos nessas cópias são registros, não instruções atuais. ETAPA-1 e ETAPA-2 continuam nos seus locais com aviso de histórico de aprendizado.

A memória do workspace registra decisões e referências de conversas; o código atual deve ser conferido para determinar caminhos de execução. Pastas `coisas velhas` não foram utilizadas nesta revisão.

## 10/11/2026 — Busca de dashboards

Pronto: busca autenticada por nome no cabeçalho de /dashboard, resultados com ícone e estados de carregamento/ausência/erro; versão paralela de Dashboard usa os mesmos JS/CSS. Provisório: adaptador lê apenas objetos marcados de teste em Metas, sem mudança no esquema. Dashboard fantasma criado (id_meta 1) e mantido para teste manual do usuário. Remoção somente após autorização explícita; preservar busca. Catálogo real e permissões por vínculo ainda precisam ser integrados, sem nomes fixos na interface. Testes HTTP e consulta real aprovados; conferência visual pelo usuário pendente. Detalhes e comandos em Website/Pages/Dashboard/RESUMO.md e database/RESUMO.md.

## Correção da execução da busca — 10/11/2026

Confirmado: Dashboard fantasma já persistido em Metas, id_meta 1, e encontrado pela consulta real. A instância na porta 3000 retornava HTTP 404 para /auth/dashboards: processo antigo sem carregar a nova rota. Reiniciar o Node após adicionar rotas; atualizar o navegador. Não duplicar o registro nem criar outra tabela. Retirados tests/dashboards.test.cjs, database/dashboard-fantasma.cjs, script npm test:busca e a injeção de catálogo exclusiva do teste. Busca e registro mantidos. Remoção do registro ainda depende da autorização após teste.

## Etapa concluída — 10/11/2026

Usuário confirmou o funcionamento da busca e autorizou a remoção do fantasma. Excluído somente o registro id_meta 1, com nome Dashboard fantasma, marcador Dashboard teste e id_projeto 0. Retirados o campo teste da resposta, o sufixo visual de teste e o marcador exclusivo do fantasma na consulta. Os auxiliares de criação/remoção e teste já haviam sido excluídos. Nenhum ícone/HTML exclusivo ficou na página: o ícone de resultado é genérico da busca.

Preservados campo, CSS, JS, rota autenticada e consulta parametrizada. O adaptador provisório agora aceita registros marcados ROLE = Dashboard e id_projeto = 0 em Metas; não há nenhum dashboard criado por esta entrega. Não converte metas comuns em dashboards. Quando o catálogo real for implementado, substituir este adaptador e aplicar os vínculos/permissões da conta. Criação real continua pendente. O estado sem resultados após a remoção é esperado. Este registro substitui as pendências anteriores de teste e autorização de remoção.

# Atualizações — fechamento de 22/11/2026

## Migração EJS e busca contextual de Metas

Dashboard, Metas e central de Equipes usam rotas renderizadas e protegidas, com menu/cabeçalho compartilhados. O menu recebeu pagina para destacar a seção; o cabeçalho recebeu busca para ajustar texto e contexto do campo. Nome da conta é passado pelo servidor.

Foram aplicados os campos pesquisáveis de Metas e o esquema de vínculos Dashboard/Equipe_Membros na mesma base cadastros_DS. Criados app/routes/metas.js e app/infra/metas.js, com validação do termo e autorização por dashboard, de acordo com a conta criadora ou participação em equipe.

O frontend deixou de desativar Metas e passou a consultar /auth/metas com dados.metas. Corrigida a duplicação que mantinha a consulta antiga de Dashboard e sobrescrevia a mensagem. A simulação final do arquivo salvo encontrou uma única requisição por contexto.

## Fechamento e próximas etapas

Próxima função: busca de Equipes. A central já é EJS; faltam endpoint, consulta e configuração próprios. Depois, avaliar a necessidade de EJS em cada HTML restante antes de converter.

Análise geral registrada em REVISOES.md, incluindo o pedido de melhor organização dos arquivos relacionados e separação das buscas.

Pendências observadas: script do modal ausente em meta.ejs; entrega direta de fontes .ejs a contas autenticadas; testes de navegação com expectativas antigas. O adaptador de Dashboard permanece provisório.

Guias de estudo por funcionalidade, resumo, continuidade, banco e variáveis preparados neste fechamento. Sem alteração de código ou registros do banco na elaboração documental. Aplicação dos documentos no repositório ativo ainda será feita manualmente.

Verificações atuais e limites em [VERIFICACOES](VERIFICACOES-2026-11-22.md); índice em [INDICE-RELATORIOS](INDICE-RELATORIOS-2026-11-22.md).

## Organização dos arquivos — 23/11/2026

Guias locais e índices acrescentados; relatório de verificações de 22/11 colocado no destino já citado; quatro textos de planejamento reunidos sem alterar conteúdo. [Detalhes e mapa](ORGANIZACAO.md). Sem migração de telas, refatoração de buscas ou execução SQL.

## 26/11/2026 — Correções da Home e tema compartilhado

Implementadas revisão da prévia da Home conforme a central real, seções de apresentação ao longo da página e remoção de Contato da Home. Tema claro/escuro compartilhado entre duas Homes e 11 telas internas, preservando Login/cadastros. Um JS e um CSS centralizam preferência por navegador/origem, botão e adaptação das cores; sincronização cobre abas e Voltar/Avançar. Não foram criados EJS nem alterados SQL, autenticação ou rotas.

Guia novo: [TEMA-RESUMO](../app/views/components/TEMA-RESUMO.md); resumos das seções e continuidade receberam complementos sem apagar histórico. Os 10 testes focados passaram. Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Suítes antigas e testes MySQL não foram repetidos. Pendências de modal de Metas, busca de Equipe, EJS estático e testes de rotas continuam registradas.
