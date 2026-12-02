# Contato — localização e estudo

Conferência organizacional de 23/11/2026; sem alteração funcional.

Tela: [contato.html](contato.html). A sidebar abre o HTML diretamente, protegido por sessão; não existe alias /contato. O formulário navega por GET para um rascunho de issue no GitHub, que o usuário revisa e publica. Não há gravação na tabela Contato nem envio automático de mensagem. Canais fictícios e integração própria continuam pendentes.

O histórico detalhado permanece em [Contato/RESUMO](../../../Website/Pages/Contato/RESUMO.md). Consulte o [mapa do projeto](../../../docs/ORGANIZACAO.md) para distinguir a entrada atual das cópias paralelas. Nenhuma conversão para EJS foi realizada nesta organização.

## 26/11/2026 — Tema compartilhado

Implementados tema sincronizado com a Home e botão no cabeçalho; apresentação, cartões, formulário e menu de contas acompanham a escolha. A remoção de Contato solicitada na Home não exclui esta tela interna. O formulário continua apenas abrindo o rascunho de issue no GitHub, sem publicação automática.

Guia: [tema compartilhado](../components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Nenhuma mudança de SQL, autenticação ou rotas foi feita.


## Polimento dos cabeçalhos — 27/11/2026

Retirada a barra de pesquisa de Perfil e Contato, incluindo a versão paralela de Perfil em Website/Pages. Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
