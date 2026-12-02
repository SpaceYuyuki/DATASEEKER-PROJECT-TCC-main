# Metas — guia da pesquisa, dos vínculos e da tela

Estado conferido em 22/11/2026. A pesquisa está integrada no código; criação, listagem principal, progresso e alertas não foram implementados por essa entrega.

## Caminho completo de uma pesquisa

| Passo | Arquivo | Entrada e saída |
| --- | --- | --- |
| Abrir a tela | app/routes/pages.js | GET /metas → conta validada → nome para meta.ejs. |
| Montar cabeçalho | app/views/projetos/meta.ejs e partials/cabecalho.ejs | busca: 'metas' → texto e data-busca-tipo="metas". |
| Digitar | app/views/components/buscar-dashboards.js | input → espera de 250 ms → GET /auth/metas?q=termo. |
| Autorizar | app/middlewares/autenticacao.js | Sessão → req.conta; sem sessão válida, API retorna 401. |
| Validar termo | app/routes/metas.js | q string de até 100 caracteres depois de trim; inválido → 400. |
| Consultar | app/infra/metas.js | termo e conta → SQL parametrizado → até 20 metas acessíveis. |
| Responder | app/routes/metas.js | { metas: [{ id, nome, id_dashboard }, ...] }. |
| Exibir | buscar-dashboards.js | dados[tipo] → nome com textContent; vazio, erro e carregamento próprios. |

## O que mudou no cabeçalho

A página chama include('../partials/cabecalho', { busca: 'metas' }). O segundo argumento fornece uma variável ao partial. tipoBusca é calculado com typeof busca para permitir o padrão dashboards onde nenhum contexto foi informado.

O texto acessível fica em um span sr-only dentro do label; leitores de tela conseguem identificar a finalidade do campo mesmo quando o placeholder desaparece ao digitar. O input é o controle em que o usuário escreve. data-busca-tipo é informação para o JavaScript, não uma permissão de acesso. A segurança dos registros fica na consulta do servidor.

O atributo data-busca-dashboard foi mantido por compatibilidade com o seletor antigo, embora agora sirva também a Metas. A revisão de nomes genéricos está planejada, não aplicada.

## Como estudar app/routes/metas.js

exigirConta roda antes do handler e preenche req.conta. req.query.q lê o parâmetro depois de ?q=. typeof termo !== 'string' rejeita ausência ou formatos inadequados; trim remove espaços das pontas e o limite evita termos excessivos. Uma string vazia retorna metas: [] sem consultar o DAO.

await aguarda a consulta; res.json serializa o resultado. catch encaminha falhas a next(error), que chega ao tratamento geral do Express. Esse tratamento devolve uma mensagem genérica ao cliente. O frontend distingue 401, mas para outros status usa uma mensagem geral.

## Como estudar app/infra/metas.js

1. Validar conta: somente os tipos pessoal/corporativo e ID inteiro positivo são aceitos. Isso evita consulta com identidade incompleta.
2. Escolher coluna: pessoal usa id_pessoal; corporativo usa id_corp. O nome interpolado na SQL vem apenas dessas duas opções fixas, nunca de um texto livre da requisição.
3. SELECT m.id_meta AS id e m.nome_meta AS nome: os aliases padronizam a resposta para a interface. m e d são apelidos de Metas e Dashboard.
4. INNER JOIN Dashboard: a meta precisa ter um dashboard correspondente para entrar na pesquisa. Metas antigas sem id_dashboard ficam de fora.
5. LOCATE(?, m.nome_meta) > 0: procura o trecho literal no nome. Na collation observada durante a sessão, a consulta foi conferida também para diferença de maiúsculas. Não pressupor automaticamente as mesmas regras em outra base/collation.
6. d.coluna = conta.id: permite a conta criadora do dashboard.
7. OR EXISTS (... Equipe_Membros ...): permite a conta que participa da equipe associada ao dashboard. EXISTS testa a presença do vínculo sem multiplicar cada meta pela quantidade de membros.
8. ORDER BY e LIMIT 20: mantêm ordem previsível e limitam a resposta; não há paginação implementada.
9. [termo, conta.id, conta.id]: preenche os três valores marcados por ?. O ID aparece duas vezes por participar das duas verificações de acesso.

const [metas] = await pool.execute(...) usa desestruturação: o driver devolve linhas e metadados; a variável recebe as linhas. Não é a criação de outra tabela ou de outro banco.

## Regra de acesso já aprovada

Uma meta pertence exclusivamente a um dashboard. O acesso da meta acompanha o dashboard: conta criadora ou membro da equipe vinculada. Não voltar a discutir uma regra de metas privadas somente do criador como se a decisão ainda estivesse em aberto.

Contas pessoal e corporativa podem possuir o mesmo número de ID. O tipo é parte da identidade; por isso o código seleciona a coluna correta. id_equipe NULL significa que não há equipe vinculada; o acesso do criador ainda pode existir.

## Banco, aplicação dos scripts e limites

Foram acrescentados nome_meta e id_dashboard à tabela Metas e um índice composto. Dashboard e Equipe_Membros foram criadas em database/metas-vinculos.sql, com CHECK, UNIQUE e FKs, incluindo o vínculo de Metas com Dashboard. Esses comandos já foram aplicados na base cadastros_DS durante a sessão.

O arquivo SQL não é executado pelo Node ao pesquisar. A aplicação consulta as estruturas já existentes usando Config/banco.js. Rodar database.sql não importa os arquivos da pasta database automaticamente. Não repetir a migração na base já atualizada.

nome_meta e id_dashboard ainda aceitam NULL. A regra de novos cadastros deve garantir o vínculo no futuro; a pesquisa não corrige dados antigos nem preenche os campos. id_projeto continua obrigatório no esquema legado e precisa de uma decisão antes do CRUD.

## Problemas corrigidos e estado final

O bloqueio provisório campo.disabled = true impedia digitar. Foi substituído pela lógica de contextos implementados. Depois, a versão nova tinha sido inserida dentro da versão antiga, deixando dois listeners de input: /auth/metas e /auth/dashboards. A resposta antiga podia sobrescrever a nova.

O arquivo final contém uma única implementação; a simulação confirmou uma requisição a /auth/metas e o texto de metas. Não foi apenas uma troca cosmética de mensagem.

Foi detectada outra pendência no fechamento: meta.ejs carrega auth-api.js, sessao.js e buscar-dashboards.js, mas não metas-modal.js. O HTML do dialog permanece e o botão começa disabled. Repor esse script uma vez e conferir o modal na retomada. A pesquisa e o modal são funções independentes.

Os quatro zeros e o painel sem dashboards continuam fixos. A pesquisa não recalcula os indicadores, não abre uma meta e não atualiza a lista principal. Não concluir que a base está vazia somente porque o HTML mostra zero.

## Validação e estudo seguinte

A consulta proposta foi validada durante a sessão em tabelas temporárias privadas da conexão, cobrindo criador/membro pessoal e corporativo, ausência de acesso, nomes e valores literais. Não foram mantidos registros de demonstração. O HTTP final usou conta/sessão simuladas: /metas renderizou, informou contexto metas e /auth/metas?q= retornou 200 sem consultar o banco.

Uma consulta não vazia autenticada com dados reais pelo navegador ainda precisa ser confirmada, usando registros já existentes e permitidos. Ver [verificações](../../../docs/VERIFICACOES-2026-11-22.md), [busca](../components/BUSCA-RESUMO.md), [banco](../../../database/RESUMO.md) e [continuidade](../../../Website/Pages/CONTINUIDADE.md).

## Organização — 23/11/2026

A central é meta.ejs, renderizada por /metas. Busca usa /auth/metas e herda acesso do dashboard por criador ou membro. Criação e lista principal não foram integradas. O script do modal continua ausente no template conferido; a organização não corrigiu essa regressão.

Este guia permanece junto da tela atual. O resumo em Website/Pages conserva o histórico da seção; não indica que a cópia HTML tenha recebido a migração. [Mapa geral](../../../docs/ORGANIZACAO.md).

## 26/11/2026 — Tema compartilhado

Implementados botão no cabeçalho, tema sincronizado com a Home e cores dos indicadores, estado vazio, menu de contas, busca e modal. A versão paralela de Metas recebe os mesmos arquivos. Isso altera a apresentação: a ausência do carregamento de metas-modal.js no template atual continua pendente, assim como as demais funções de negócio.

Guia: [tema compartilhado](../components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. SQL, autenticação e rotas foram preservados; as suítes antigas não foram repetidas.


## Polimento dos cabeçalhos — 27/11/2026

Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
