# Equipe — tela interna

Revisado em 04/11/2026. `equipe.html` é o destino de `/equipe`; Entrar abre `equipe-detalhes.html`. CSS em `static/equipe-detalhes.css`, compartilhando a base Dashboard/Equipe. Ambos os HTMLs exigem sessão no servidor.

A composição de 23/10 possui dashboards, metas e atividade à esquerda; membros e resumo à direita. Mensagens vazias, contagens zero e Sem atividade são apresentação fixa. Membros/iniciais ilustrativos não são vínculos reais. O cabeçalho agora usa a conta ativa e o menu compartilhado de sessão; a antiga descrição de página sem scripts/autenticação está superada.

Visão geral, Dashboards, Metas e Membros são âncoras locais. Não criam abas, mudam a equipe nem executam consultas. Sem criação, edição, exclusão, convites ou administração de equipes.

Pendentes: identificadores, autorização no servidor, membros reais, dashboards compartilhados, metas relacionadas e resumo derivado desses mesmos dados. Diferenciar vazio, erro, carregamento e acesso negado. Atividade deve vir de eventos reais, não da simples visita. O vínculo equipe/projeto/fonte/relatório faz parte da direção aprovada de 29/10, ainda sem esquema final.

[Resumo da seção](../../../Website/Pages/Equipe/RESUMO.md) · [Histórico](../../../docs/ATUALIZACOES.md). A validação visual de 23/10 está preservada como registro histórico, não como teste repetido nesta revisão.

# Equipe — central, detalhes e próxima pesquisa

Estado conferido em 22/11/2026. A central já é EJS; o detalhamento continua HTML. As contagens e os membros exibidos são apresentação ilustrativa.

## Arquivos e relações

| Arquivo | Papel |
| --- | --- |
| app/routes/pages.js | GET /equipe exige conta e renderiza projetos/equipe. |
| app/views/projetos/equipe.ejs | Central com o card de exemplo e includes. |
| app/views/partials/menu-lateral.ejs | pagina: 'equipe' ativa o item correto. |
| app/views/partials/cabecalho.ejs | Conta e busca; ainda recebe o padrão dashboards nesta tela. |
| app/views/projetos/equipe-detalhes.html | Visão interna fixa aberta pelo link Entrar. |
| static/equipe.css e equipe-detalhes.css | Estilos da central e da visão interna. |
| database/metas-vinculos.sql | Estrutura aplicada de Equipe_Membros e vínculo de Dashboard com Equipe. |

A rota antiga /app/views/projetos/equipe.html redireciona para /equipe. O link Entrar atual é absoluto: /app/views/projetos/equipe-detalhes.html. Isso mantém a resolução do endereço ao acessar a central por uma URL curta.

## A busca que falta

O include do cabeçalho não fornece busca. Por isso o HTML gerado recebe data-busca-tipo="dashboards" e dispara a pesquisa de dashboards. Não existe rota /auth/equipes nem DAO próprio de pesquisa.

Plano: definir consulta autorizada a Equipe/Equipe_Membros, criar a rota com validação de q e resposta { equipes: [...] }, configurar explicitamente o contexto equipes e aceitar esse contexto no componente de busca. É preciso conferir a regra de listagem das equipes e a relação de membros; não pesquisar toda a tabela por ter uma sessão válida.

Somente mudar para busca: 'equipes' não implementa a função: o script atual rejeita esse tipo e desativa o campo. Somente mudar a mensagem também não troca o endpoint ou a autorização.

## O detalhamento atual

equipe-detalhes.html tem blocos de dashboards, metas, atividade e membros. Os links de Visão geral, Dashboards, Metas e Membros são âncoras da própria página, não consultas nem abas que trocam dados. A proteção de sessão não seleciona uma equipe: não há ID no caminho nem verificação da participação para essa página de exemplo.

Esse HTML é candidato à migração EJS para reaproveitar componentes. Antes de convertê-lo, definir como receberá a identificação da equipe e como o servidor autorizará o acesso. A rota final ainda não foi escolhida. Não publicar um caminho com ID inventado como contrato implementado.

## Checklist da próxima etapa

- Conferir o estado real das tabelas sem duplicá-las.
- Implementar pesquisa parcial por nome, com valores parametrizados e acesso por conta.
- Distinguir vazio, falha e sessão expirada.
- Conferir que a tela Equipe só chama /auth/equipes.
- Manter os nomes/membros ilustrativos identificados como exemplo até a integração real.
- Atualizar este guia e o resumo da seção após a implementação.

Estudo complementar: [busca](../components/BUSCA-RESUMO.md), [EJS](EJS-RESUMO.md), [resumo da seção](../../../Website/Pages/Equipe/RESUMO.md) e [continuidade](../../../Website/Pages/CONTINUIDADE.md).

## Organização — 23/11/2026

A central é equipe.ejs, renderizada por /equipe; equipe-detalhes.html é a tela interna. A busca própria de equipes falta: não existe /auth/equipes e o cabeçalho ainda assume dashboards. O card ilustrativo não é listagem real.

Este guia permanece junto da tela atual. O resumo em Website/Pages conserva o histórico da seção; não indica que a cópia HTML tenha recebido a migração. [Mapa geral](../../../docs/ORGANIZACAO.md).

## 26/11/2026 — Tema compartilhado

Implementados tema sincronizado com a Home e controle no cabeçalho da central de Equipes, de sua versão paralela e de equipe-detalhes.html. Cards, filtros, membros, navegação interna, painéis vazios e resumo da equipe recebem cores adequadas ao tema. Dados ilustrativos e funções desativadas continuam como antes; a busca própria de Equipe permanece pendente.

Guia: [tema compartilhado](../components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Nenhuma mudança de SQL, autenticação ou rotas foi feita.


## Polimento dos cabeçalhos — 27/11/2026

Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
