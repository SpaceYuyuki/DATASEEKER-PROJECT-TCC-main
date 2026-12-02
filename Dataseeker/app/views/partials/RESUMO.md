# Fragmentos compartilhados

`cabecalho.ejs` monta nome, pesquisa e menu de contas. Recebe nome da rota; busca vem do include e assume dashboards quando omitida. `menu-lateral.ejs` recebe pagina para destacar dashboard, metas ou equipe; href define o destino, pagina define o destaque.

Dashboard, Metas e Equipe incluem os dois arquivos. Metas passa busca: metas; Equipe ainda recebe o padrão dashboards, portanto sua pesquisa própria está pendente. Estes fragmentos executam no servidor; os JS em components executam no navegador.

[Guia EJS](../projetos/EJS-RESUMO.MD) · [Guia da busca](../components/BUSCA-RESUMO.MD). Conferido por leitura em 23/11/2026; sem mudança dos templates.

## 26/11/2026 — Botão de tema

cabecalho.ejs agora contém o botão data-theme-toggle compartilhado por Dashboard, Metas e Equipe. O botão é tratado por tema.js no navegador; o include continua recebendo os mesmos dados e não calcula nem persiste tema no servidor. Cada página inclui o JS no head antes do CSS e tema.css depois dos estilos locais. Não foram criados novos arquivos EJS.

Guia: [tema compartilhado](../components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. A busca própria de Equipe e as demais pendências documentadas permanecem abertas.


## Polimento dos cabeçalhos — 27/11/2026

Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
