# Perfil — estado atual

Revisado em 04/11/2026. Caminhos de código abaixo partem de Dataseeker.

`/perfil` leva a `app/views/projetos/perfil.html`, protegido por sessão. `app/views/components/sessao.js` preenche os elementos `data-profile` com a conta ativa recebida de `/auth/eu`; avatar usa a inicial do nome. Nome, e-mail e, quando aplicável, cargo/empresa vêm da conta real. Campos ausentes recebem Não informado.

A edição local simulada foi desativada. Editar perfil, Alterar senha e Gerenciar acesso não salvam dados nem concedem permissões. Participações, equipes e contagens continuam ilustrativas. O menu compartilhado permite adicionar/alternar contas autenticadas e sair de toda a sessão.

Pendentes: definir campos editáveis, validações, autorização de vínculos empresariais, confirmação de e-mail, API de atualização e estados de erro/sucesso. Telefone, nascimento e setor exibidos na interface não são colunas atuais das tabelas de autenticação. Preservar a composição aprovada em 02/10; testes da edição local pertencem apenas ao histórico.

## Registros e continuidade

[Atualizações e histórico](../../../docs/ATUALIZACOES.md) · [Roteiro geral](../CONTINUIDADE.md). Esta revisão conferiu documentação e código; não repetiu os testes funcionais das entregas anteriores.


## Organização — 23/11/2026

Acrescentado [guia junto da tela atual](../../../app/views/projetos/PERFIL-RESUMO.md), com localização, fluxo e pendências. Este resumo e seu histórico foram preservados. [Mapa das pastas e versões paralelas](../../../docs/ORGANIZACAO.md). Sem alteração de telas ou funções.

## 26/11/2026 — Tema compartilhado

Implementados tema sincronizado com a Home e botão no cabeçalho do Perfil atual e desta versão paralela. Painéis, campos, ações e menu de contas acompanham a escolha, mantida por navegador/origem e não por conta. Identidade autenticada e edição desativada foram preservadas.

Consulte o [guia do tema](../../../app/views/components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Nenhuma mudança de SQL, autenticação ou rotas foi feita.


## Polimento dos cabeçalhos — 27/11/2026

Retirada a barra de pesquisa de Perfil e Contato, incluindo a versão paralela de Perfil em Website/Pages. Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
