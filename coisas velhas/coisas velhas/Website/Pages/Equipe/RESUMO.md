# Equipe — resumo e continuidade

## Referência aprovada — 01/10/2026

Conversa [Criar preview de equipes](https://chatgpt.com/c/6abf0c8f-c3d8-83e9-b22d-8ec2f9df4ed0), projeto TCC. Utilizada a última imagem “Painel de Equipes DataSeeker”, aprovada com “Agora sim”. Captura da referência em assets/referencia-equipes-captura.png; o FIG anexado foi preservado no workspace como referência histórica, sem interpretação adicional da sua estrutura.

Decisão vigente: central de equipes disponíveis para visualizar, escolher e entrar. A organização lembra conceitualmente o Teams, preservando a identidade DataSeeker. As propostas anteriores com layout de metas, canais, conversas ou arquivos recentes foram rejeitadas; não reutilizá-las como requisitos.

## Pronto

- Título Suas equipes, descrição e filtros visuais Fixadas (selecionado), Recentes e Todas.
- Grade de seis equipes: Análise de Dados, Estratégia e Metas, Operações, Financeiro, Marketing e Desenvolvimento.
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
4. Substituir os exemplos pela consulta autorizada. Definir filtros de fixadas, recentes e todas, persistência e ordenação antes de habilitá-los.
5. Desenhar estados vazio, carregamento, erro, ausência de resultados e acesso negado. Não confundir lista vazia com falha na consulta.
6. Versão de descanso, popup de criação, convites e gestão de membros ainda dependem de definição e referências aprovadas. Não acrescentar canais, chats ou arquivos automaticamente.

Atualizar este resumo, CONTINUIDADE.md e VARIAVEIS.md quando essas etapas forem realizadas.

## Conferência

Verificados desktop de 1672 px e celular de 390 px, sem transbordamento horizontal; seis cards, nenhum script e nenhuma ação interna habilitada. Links de Dashboard e Metas para Equipe e retornos conferidos. O pop-up já existente de Metas continua abrindo e fechando normalmente.



## Perfil — 02/10/2026

Link Perfil habilitado na sidebar. Visualização e edição local documentadas em ../Perfil/RESUMO.md; sem autenticação ou persistência. Demais comportamentos desta seção preservados.
