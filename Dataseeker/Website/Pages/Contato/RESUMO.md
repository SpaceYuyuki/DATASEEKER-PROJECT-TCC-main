# Contato — estado atual

Revisado em 04/11/2026. Caminhos de código abaixo partem de Dataseeker.

Página em `app/views/projetos/contato.html`, acessada pela sidebar interna e protegida por sessão. Usa `static/contato.css`, base do Dashboard e menu de contas compartilhado. Não há alias `/contato` em `app/routes/pages.js`.

Formulário com Motivo e Detalhamento obrigatórios: envia uma navegação GET para o formulário de nova issue do repositório, usando `title` e `body`. O usuário revisa e publica no GitHub. A aplicação não publica automaticamente, envia e-mail ou grava chamado no MySQL; a tabela Contato do SQL não está integrada a esse formulário.

E-mail, telefone e LinkedIn são fictícios e identificados assim na tela. A disposição passa a uma coluna no celular. Pendentes: canais oficiais e eventual fluxo próprio de atendimento, caso solicitado. A presença desta página não representa integração com serviço de e-mail.

## Registros e continuidade

[Atualizações e histórico](../../../docs/ATUALIZACOES.md) · [Roteiro geral](../CONTINUIDADE.md). Esta revisão conferiu documentação e código; não repetiu os testes funcionais das entregas anteriores.


## Organização — 23/11/2026

Acrescentado [guia junto da tela atual](../../../app/views/projetos/CONTATO-RESUMO.md), com localização, fluxo e pendências. Este resumo e seu histórico foram preservados. [Mapa das pastas e versões paralelas](../../../docs/ORGANIZACAO.md). Sem alteração de telas ou funções.

## 26/11/2026 — Tema compartilhado

Implementados tema sincronizado com a Home e botão no cabeçalho da tela interna app/views/projetos/contato.html. Cartões, formulário e menu de contas acompanham a escolha. Contato foi retirado da apresentação pública da Home; a tela interna continua existente, abrindo rascunho de issue sem publicação automática.

Consulte o [guia do tema](../../../app/views/components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Nenhuma mudança de SQL, autenticação ou rotas foi feita.


## Polimento dos cabeçalhos — 27/11/2026

Retirada a barra de pesquisa de Perfil e Contato, incluindo a versão paralela de Perfil em Website/Pages. Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
