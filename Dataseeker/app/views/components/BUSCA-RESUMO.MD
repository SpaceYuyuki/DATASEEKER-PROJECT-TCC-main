# Busca compartilhada — guia do JavaScript

Estado de 22/11/2026. O arquivo buscar-dashboards.js hoje atende Dashboard e Metas. A separação em arquivos por funcionalidade, solicitada para revisão, ainda não foi feita.

## Elementos e contrato

O script encontra o campo por [data-busca-dashboard] e o painel por busca-resultados. Se algum deles não existir, encerra a execução. A função externa (() => { ... })() executa imediatamente e mantém suas variáveis em um escopo próprio, evitando expô-las como variáveis globais.

campo.dataset.buscaTipo lê data-busca-tipo do HTML. O padrão é dashboards. A lista permitida contém dashboards/metas; tipos diferentes desativam o campo. O tipo define três coisas que precisam concordar:

| Contexto | URL | Propriedade da resposta | Vazio |
| --- | --- | --- | --- |
| dashboards | /auth/dashboards?q=... | dados.dashboards | Nenhum dashboard encontrado. |
| metas | /auth/metas?q=... | dados.metas | Nenhuma meta encontrada. |
| equipes | Ainda não implementada. | Contrato planejado: dados.equipes. | Ainda não implementado. |

O contexto do navegador não autoriza o acesso aos registros. A validação da conta e a SQL continuam necessárias no servidor.

## Digitação e temporizadores

O evento input reage à alteração do valor, inclusive ao apagar. limpar() cancela a espera anterior, aborta a requisição anterior, incrementa versao, esconde o painel e remove os elementos. Se o novo termo ficar vazio depois de trim, não há requisição.

setTimeout(..., 250) espera uma pequena pausa na digitação antes de pesquisar. Esse comportamento, chamado debounce, evita uma consulta para cada tecla quando a pessoa digita rapidamente. Ele não é um limite de requisições do servidor.

AbortController permite cancelar fetch. O signal liga a requisição ao controlador. Outro temporizador aborta depois de 10 segundos. clearTimeout no finally libera esse limite após o encerramento da tentativa.

versao funciona como um contador de validade. O handler guarda o número atual e só escreve a resposta se ele ainda for igual quando o pedido terminar. Assim, uma resposta antiga não substitui a pesquisa mais recente, mesmo se o cancelamento não impedir a chegada dessa resposta.

## Requisição e resposta

encodeURIComponent prepara o termo para entrar na URL: espaços, acentos e símbolos não devem ser concatenados sem codificação. fetch faz o GET; await aguarda a resposta. Um status HTTP de erro não faz fetch lançar erro automaticamente, por isso o código verifica resposta.ok.

401 gera a orientação para entrar novamente. Outros status usam mensagem geral. resposta.json() lê o corpo. dados?.[tipo] acessa a propriedade cujo nome está em tipo; o ?. evita acessar a propriedade de null/undefined. Array.isArray confere que veio uma lista antes de iterar.

## Renderização e fechamento

O painel é limpo antes de mostrar os novos resultados. Uma lista vazia escreve a mensagem própria. Para cada item, document.createElement cria elementos; append os insere; textContent escreve o nome como texto, sem interpretar tags vindas do banco. Não usar innerHTML para esses nomes.

Os resultados atuais são div com ícone/nome. Não são links e não têm navegação por setas, abertura de detalhe ou seleção implementadas. O painel usa role=status e aria-live=polite para anunciar mudanças; isso não o transforma em uma combobox selecionável.

Escape e clique fora de .busca-dashboard chamam limpar(). O script assume uma busca por documento e IDs únicos; se futuramente houver mais de um campo, será necessário limitar a inicialização ao componente correspondente.

## A duplicação que causou a mensagem errada

A versão nova tinha sido colada dentro da implementação antiga. Isso criou dois listeners de input, cada um com seus próprios temporizadores. Uma pesquisa de Metas fazia GET /auth/metas e GET /auth/dashboards, disputando o mesmo painel.

A correção preservou apenas a implementação nova. Conferência final do arquivo real: um listener em Metas, uma requisição a /auth/metas e texto correto; Dashboard também manteve uma única requisição e seu texto. Para equipes, o tipo explícito ainda desativa o campo, confirmando que a extensão falta.

## Revisão de organização planejada

Separar inicialização/configuração de Metas, Dashboard e Equipes em arquivos identificáveis. Manter em um arquivo comum os comportamentos que são de fato iguais: temporizadores, cancelamento, estado visual e renderização segura. Isso atende à organização por função sem copiar a mesma implementação três vezes.

Ao fazer essa mudança, revisar juntos os nomes buscar-dashboards.js/.css, data-busca-dashboard e .busca-dashboard; eles hoje são genéricos no comportamento, mas específicos no nome. Atualizar templates, cópias ainda servidas e testes em conjunto. Nenhum desses novos arquivos ou nomes foi implementado por este relatório.

Veja [Metas](../projetos/METAS-RESUMO.md), [Dashboard](../projetos/DASHBOARD-RESUMO.md), [Equipe](../projetos/EQUIPE-RESUMO.md) e [REVISOES](../../../docs/REVISOES.md).

## Organização dos arquivos — 23/11/2026

O nome buscar-dashboards.js continua por compatibilidade; ele atende Dashboard e Metas. Não foram criadas cópias do mecanismo por tela. Separação/renomeação continuam propostas em REVISOES; o [mapa geral](../../../docs/ORGANIZACAO.md) esclarece por que JS de navegador está nesta pasta. Equipes continua pendente.
