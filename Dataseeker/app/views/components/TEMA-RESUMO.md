# Tema compartilhado — 26/11/2026

Implementação concluída e verificada em prévia local isolada.

## Como funciona

1. [tema.js](tema.js) é carregado sem `defer` no `head`, antes do CSS. Lê `dataseeker-tema` do `localStorage` e define `data-theme` no elemento `html` antes da primeira pintura. Sem preferência válida, usa `dark`.
2. O botão com `data-theme-toggle` alterna `dark`/`light`, atualiza o nome acessível e salva a preferência. Há um único controlador para Home e telas internas.
3. [tema.css](../../../static/tema.css) entra depois dos estilos locais da página, incluindo busca e menu de contas. Centraliza as cores claras e o botão; o visual escuro existente continua sendo a base.
4. O evento `storage` atualiza outras abas da mesma origem. O controlador relê o valor atual, evitando restaurar um evento antigo. `pageshow` repete a leitura ao voltar/avançar no navegador. Esses eventos não gravam a preferência novamente.

A escolha pertence ao navegador e à origem (protocolo, endereço e porta), não à conta autenticada. Trocar de conta preserva o tema nesse navegador. Não há banco, cookie de sessão, rota ou integração de backend para o tema. Login e todos os cadastros não carregam os arquivos compartilhados.

Se o navegador bloquear o armazenamento, o botão continua alternando a página aberta. A preferência pode não sobreviver à navegação nem sincronizar com outras abas; falhas de leitura/escrita são tratadas sem interromper as demais funções.

## Telas abrangidas

São 13 entradas: duas Homes e 11 telas internas. Os arquivos existentes foram preservados, sem criar ou converter EJS.

| Local | Entradas |
| --- | --- |
| `app/views/projetos` | `home.html`, `dashboard.ejs`, `meta.ejs`, `equipe.ejs`, `equipe-detalhes.html`, `perfil.html`, `contato.html` |
| `Website/Pages` | `Home1/app/index.html`, `Dashboard/app/index.html`, `Dashboard/app/dashboard-pbi.html`, `Metas/app/index.html`, `Equipe/app/index.html`, `Perfil/app/index.html` |

O botão dos três templates existentes vem de `app/views/partials/cabecalho.ejs`; os HTMLs possuem seu próprio botão e usam o mesmo JS/CSS. A prévia Power BI está incluída como interface local ilustrativa, não como integração externa. Manual permanece somente item desativado: ainda não existe uma tela a adaptar.

## Conferência e retomada

[tests/tema.test.cjs](../../../tests/tema.test.cjs) passou nos 10 testes focados. Executar na raiz da aplicação: `node --test --test-isolation=none tests/tema.test.cjs`. O teste simula abas/DOM para verificar preferência antes do conteúdo, acessibilidade, sincronização, eventos antigos, Voltar/Avançar, limpeza e falhas de armazenamento; também confere os 13 pontos de entrada e a exclusão de Login/Cadastro.

Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Não foram repetidas as suítes antigas de autenticação nem testes MySQL. Permanecem separadas desta entrega as pendências do script do modal de Metas, da busca própria de Equipe, da publicação estática de fontes EJS e das expectativas antigas dos testes de rotas.


## Logos originais por tema — 26/11/2026

Corrigida a marca nas páginas com tema compartilhado: `tema.js` escolhe `/assets/logobranca.png` no escuro e `/assets/logopreta.png` no claro para todas as imagens de marca, incluindo cabeçalho, menu e rodapé. São os arquivos existentes do projeto, sem edição da imagem. Removido o filtro CSS que escurecia a logo branca e apagava os detalhes roxos. A escolha acompanha o mesmo fluxo de tema, inclusive recarga, outras abas e Voltar/Avançar, sem novo armazenamento ou controlador. Login/cadastro e a captura original da Home permanecem preservados.
Verificação desta correção: 10 testes de tema passaram, incluindo seleção das logos ao alternar, recarregar, sincronizar abas e voltar na navegação. Home (cabeçalho e rodapé) e Dashboard conferidos no navegador nos dois temas, com arquivos originais carregados e sem filtro CSS.
