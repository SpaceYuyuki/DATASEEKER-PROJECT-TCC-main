# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/Equipe/RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
> Atualização 27/10/2026: cadastro e login reais concluídos. Páginas internas exigem sessão e possuem Sair; cabeçalho usa identidade da conta. Dados dos módulos continuam ilustrativos. Perfil não oferece mais edição local simulada. Guia: Website/Pages/Login/ETAPA-3.md, a partir da raiz Dataseeker. As referências antigas ao acesso demo/sem autenticação estão superadas.

# Equipe — resumo e continuidade

## Referência aprovada — 01/10/2026

Conversa [Criar preview de equipes](https://chatgpt.com/c/6abf0c8f-c3d8-83e9-b22d-8ec2f9df4ed0), projeto TCC. Utilizada a última imagem “Painel de Equipes DataSeeker”, aprovada com “Agora sim”. Captura da referência em assets/referencia-equipes-captura.png; o FIG anexado foi preservado no workspace como referência histórica, sem interpretação adicional da sua estrutura.

Decisão vigente: central de equipes disponíveis para visualizar, escolher e entrar. A organização lembra conceitualmente o Teams, preservando a identidade DataSeeker. As propostas anteriores com layout de metas, canais, conversas ou arquivos recentes foram rejeitadas; não reutilizá-las como requisitos.

## Pronto

- Título Suas equipes, descrição e filtros visuais Fixadas (selecionado), Recentes e Todas.
- Um único card de exemplo: Análise de Dados. Os outros cinco foram removidos a pedido do usuário em 23/10/2026.
- Cada card tem cor/ícone próprio, descrição, avatares ilustrativos, número de membros, menu e Entrar.
- Grade de três colunas no desktop amplo, duas em largura intermediária e uma no celular.
- Acesso Equipe na sidebar de Dashboard e Metas; retorno pelos links da nova tela. Mesma base visual, fonte, logo e cabeçalho do Dashboard.
- Tags separadas e indentadas com dois espaços; propriedades CSS em linhas separadas. Sem EJS.

## Provisório

Página preenchida de exemplo, sem JavaScript, API, sessão ou armazenamento. Equipes e contagens são exemplos da imagem, não dados reais. Avatares usam iniciais fictícias em vez das fotografias do mockup. A quantidade de avatares exibidos é apenas uma amostra dos membros.

Filtros, menus e Entrar estão desativados. A área interna de cada equipe não existe ainda; não foram criados links fictícios ou ações de participação. Somente a navegação entre páginas já existentes funciona.

## Arquivos e responsabilidades

- app/index.html: conteúdo estático, cards e navegação.
- style/style.css: apresentação própria e adaptações responsivas.
- assets/referencia-equipes-captura.png: captura do modelo consultado, não o PNG original.
- ../../Dashboard/style/style.css e assets/logobranca.png: base e marca compartilhadas.

## Direcionamentos funcionais

1. Aprovar a tela interna da equipe e o destino de Entrar. Esse botão deve abrir a equipe acessível, não cadastrar ou aceitar convite por inferência.
2. Definir equipes disponíveis para cada usuário, vínculo com empresa, papéis e permissões; validar acesso no servidor.
3. Planejar rotas e acesso a dados na etapa de Node.js/DAO anunciada pelo usuário. Login, rotas e backend não foram implementados nesta entrega.
4. Substituir o exemplo pela consulta autorizada. Definir filtros de fixadas, recentes e todas, persistência e ordenação antes de habilitá-los.
5. Desenhar estados vazio, carregamento, erro, ausência de resultados e acesso negado. Não confundir lista vazia com falha na consulta.
6. Versão de descanso, popup de criação, convites e gestão de membros ainda dependem de definição e referências aprovadas. Não acrescentar canais, chats ou arquivos automaticamente.

Atualizar este resumo, CONTINUIDADE.md e VARIAVEIS.md quando essas etapas forem realizadas.

## Conferência

Na implementação inicial de 01/10/2026, foram verificados desktop de 1672 px e celular de 390 px, sem transbordamento horizontal; seis cards, nenhum script e nenhuma ação interna habilitada. Links de Dashboard e Metas para Equipe e retornos conferidos. O pop-up já existente de Metas continua abrindo e fechando normalmente.



## Perfil — 02/10/2026

Link Perfil habilitado na sidebar. Visualização e edição local documentadas em ../Perfil/RESUMO.md; sem autenticação ou persistência. Demais comportamentos desta seção preservados.

## Ajuste — 23/10/2026

Mantida somente Análise de Dados como exemplo visual. Removidos os outros cinco cards do HTML; primeiro card e CSS preservados. Conferida a presença de um único card. A referência original continua como histórico; a quantidade atual segue este pedido. A listagem real continua pendente da integração.

## Correção do caminho de Equipe — 23/10/2026

A rota /equipe aponta para app/views/projetos/equipe.html. Removidos os cinco cards excedentes desse arquivo, mantendo somente Análise de Dados. As alterações anteriores em Website/Pages/Equipe não atualizavam essa rota. Conferir sempre o destino em app/routes/pages.js antes de editar telas. Nenhuma lógica ou estilo alterado.


## Visão geral interna da equipe — 23/10/2026

Implementada em app/views/projetos/equipe-detalhes.html, com static/equipe-detalhes.css. Entrar em app/views/projetos/equipe.html leva à nova tela. Dashboards, metas, resumo e atividade em descanso; membros são exemplos da referência. Links internos são âncoras, sem novas funcionalidades ou rotas. Guia vigente completo: app/views/projetos/EQUIPE-RESUMO.md. Os direcionamentos antigos que dizem que a tela interna ainda não existe estão superados. Pastas coisas velhas não foram utilizadas nem alteradas.

## Menu de contas da sessão

O botão de conta no cabeçalho interno lista nome, e-mail e permissão. Adicionar uma conta abre o Login e preserva as contas já autenticadas. Selecionar outra conta abre seu Dashboard. Sair encerra a sessão de todas as contas.
````
