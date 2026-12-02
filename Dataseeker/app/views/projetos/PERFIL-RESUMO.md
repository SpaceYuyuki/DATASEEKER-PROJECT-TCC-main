# Perfil — localização e estudo

Conferência organizacional de 23/11/2026; sem alteração funcional.

Tela: [perfil.html](perfil.html). `/perfil` redireciona para esta tela protegida. `sessao.js` consulta /auth/eu e preenche a identidade real. A edição local de exemplo está desativada; `perfil.js` remanescente não significa API de edição implementada. Participações e contagens continuam ilustrativas. Edição persistente, senha e permissões ainda precisam de implementação.

O histórico detalhado permanece em [Perfil/RESUMO](../../../Website/Pages/Perfil/RESUMO.md). Consulte o [mapa do projeto](../../../docs/ORGANIZACAO.md) para distinguir a entrada atual das cópias paralelas. Nenhuma conversão para EJS foi realizada nesta organização.

## 26/11/2026 — Tema compartilhado

Implementados tema sincronizado com a Home e botão no cabeçalho, também na versão paralela do Perfil. Identidade, painéis, campos, ações e menu de contas acompanham a preferência do navegador. A preferência não pertence à conta e não altera a identidade autenticada; edição de perfil continua desativada.

Guia: [tema compartilhado](../components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Nenhuma mudança de SQL, autenticação ou rotas foi feita.


## Polimento dos cabeçalhos — 27/11/2026

Retirada a barra de pesquisa de Perfil e Contato, incluindo a versão paralela de Perfil em Website/Pages. Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
