# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/Metas/RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
> Atualização 27/10/2026: cadastro e login reais concluídos. Páginas internas exigem sessão e possuem Sair; cabeçalho usa identidade da conta. Dados dos módulos continuam ilustrativos. Perfil não oferece mais edição local simulada. Guia: Website/Pages/Login/ETAPA-3.md, a partir da raiz Dataseeker. As referências antigas ao acesso demo/sem autenticação estão superadas.

# Metas — resumo e continuidade

## Histórico de referência — 28/09/2026

Conversa [Tela Metas e fluxos](https://chatgpt.com/c/6ab719a1-698c-83e9-8b65-dfd4d4d21228), anteriormente chamada Relembrar dashboards. Considerada a imagem final após a retirada de Projetos e Dados e o resumo conceitual aprovado pelo usuário.

Captura da referência consultada: `assets/referencia-metas-2026-09-28-captura.png`. O download do PNG original não foi concluído pelo navegador; esta captura registra a versão visual consultada. A imagem antiga `assets/referencia-metas.png` permanece somente como histórico, não é a especificação atual nem é carregada pela tela.

## Versão anterior — 28/09/2026

- Cabeçalho com busca, notificações e usuário ilustrativo; navegação Dashboards, Metas, Equipe / Perfil, Contato, Manual.
- Título “Suas metas e relatórios”, descrição curta e botão Criar nova meta.
- Quatro indicadores ilustrativos: 12 metas criadas, 8 em andamento, 3 alertas e 4 alcançadas. Alcançadas tem destaque reduzido.
- Três linhas com ícone, nome, dashboard de origem, status, progresso/valor e ícones de relatório, edição e exclusão.
- Lista ocupa toda a largura útil, com reorganização responsiva no celular.
- Links Dashboard ↔ Metas. Tags em linhas separadas, indentação de dois espaços e propriedades CSS separadas.

## Mudanças em relação a 25/09/2026

Removidos o banner superior, as descrições extensas de cada meta e o painel lateral Alertas recentes. Os cards grandes foram substituídos por linhas para priorizar o acompanhamento e reservar os detalhes para a abertura de cada meta. Acrescentado o indicador Metas alcançadas sem competir com os alertas. Projetos e Dados saíram da barra lateral de Metas e Dashboard; essa retirada não define a exclusão das fontes de dados do fluxo conceitual.

## Provisório e limites da etapa

Somente HTML/CSS: sem JavaScript, cálculos, CRUD, API, armazenamento, notificações, modais funcionais ou EJS. Todos os botões estão desativados. Percentuais, contagens e valores são exemplos fixos; os três registros recentes não representam o total de 12. Status e tendências não estabelecem regras de negócio. Os nomes dos dashboards são textos de referência, sem destinos fictícios.

## Arquivos

- `app/index.html`: estrutura sem scripts, símbolos SVG e valores ilustrativos.
- `style/style.css`: indicadores, linhas, progresso estático, ações e responsividade.
- Base CSS e marca compartilhadas com Dashboard; preservar os caminhos relativos.

## Direcionamentos para a etapa funcional

1. Fluxo vigente: **Dashboard → indicador → Meta → acompanhamento → relatório/alerta**. Meta parte de um indicador mensurável, não é uma tarefa genérica.
2. O relatório é a visão detalhada daquela meta. Definir e desenhar essa tela antes de ativar o ícone; não construir um sistema paralelo de relatórios por inferência.
3. Confirmar campos de criação/edição, indicador disponível, objetivo, período e unidade; definir cálculo de progresso, condições de atenção e tratamento de dados ausentes ou desatualizados.
4. Definir permissões, API, carregamento, erros e estados vazios (sem metas e sem dashboards). Desenhar confirmação de exclusão antes de implementar.
5. A atualização de metas junto da atualização dos dados foi sugerida como alternativa ao tempo real; periodicidade e arquitetura permanecem pendentes. E-mails e regras avançadas não são requisitos aprovados.
6. Substituir exemplos por dados reais e habilitar controles somente na etapa funcional autorizada. Não reintroduzir banner, cards extensos, painel de alertas recentes ou Projetos/Dados na sidebar por reutilização de versões antigas.

O roteiro geral está em [CONTINUIDADE.md](../CONTINUIDADE.md).

## Estado vigente — 30/09/2026

Implementado o estado de descanso aprovado nesta conversa, na imagem final sem o botão central. As três metas ilustrativas foram substituídas por um painel vazio com ícone de alvo, título “Você ainda não tem metas criadas” e orientação “Crie sua primeira meta a partir de um indicador dos seus dashboards.”

Os quatro indicadores estão zerados; tendências, minigráficos e Ver todas foram removidos. Apenas o CTA superior Criar nova meta permanece, desativado nesta etapa visual. Cabeçalho, navegação e identidade visual preservados. Não há scripts, cálculos, autenticação, API ou EJS.

### Continuidade do estado vazio

- Este é um estado estático de apresentação; zeros não representam consulta ao banco.
- Na integração, mostrar este painel somente após uma consulta bem-sucedida sem metas. Carregamento, erro e ausência de dashboards devem ter estados próprios; não tratar falhas como zero metas.
- Quando houver registros reais, substituir o painel pela listagem em linhas definida em 28/09. Seus estilos permanecem reservados no CSS, sem exemplos ocultos no HTML.
- Ligar somente o CTA superior ao fluxo aprovado de criação, após definir campos e permissões. Não recriar um segundo botão dentro do painel vazio.
- Manter o fluxo e as pendências funcionais descritas acima; esta revisão altera somente o estado apresentado.

### Conferência desta revisão

Verificados desktop (1672 px) e celular (390 px), sem transbordamento horizontal. Confirmados quatro zeros, nenhuma linha de exemplo, nenhum script e apenas um botão na área principal, desativado.

## Pop-up sem dashboards — 30/09/2026

Referência: última imagem da conversa Tela Metas e fluxos, “Modal de Dashboard Vazio no DataSeeker”. Reproduzida a janela com título, ilustração SVG, aviso de ausência de dashboards, orientação, Cancelar e Criar meu primeiro dashboard. O fundo mantém a tela de descanso aprovada; a imagem de origem usa metas de exemplo ao fundo, que não fazem parte deste estado.

O CTA superior agora abre um dialog nativo. X, Cancelar e Escape fecham; o foco volta ao acionador. Este é o único JavaScript adicionado, em app/metas-modal.js: não consulta dados, não simula cadastro, não salva informações nem calcula condições. Sem EJS. O botão de criar dashboard permanece desativado porque esse fluxo ainda não existe.

O estado “sem dashboards” é fixo nesta prévia, não resultado de consulta. Na etapa funcional, verificar os dashboards acessíveis ao usuário; diferenciar consulta vazia, carregamento e falha. Quando houver dashboard, exibir a versão de personalização, ainda não implementada.

Decisões mais recentes: uma meta pertence a um dashboard; um dashboard pode ter zero ou várias metas. Nomes não precisam coincidir. Alertas serão automáticos a partir de prazos e completude; a proposta anterior de condição manual de alerta foi superada. Limiares, periodicidade, dados e permissões ainda precisam ser definidos. As linhas serão previews clicáveis que expandem o detalhamento da meta; expansão e criação reais continuam pendentes.

Conferência do pop-up: desktop de 1440 px e celular de 390 px, sem transbordamento horizontal. Abertura, Cancelar, X, Escape e retorno do foco verificados; sintaxe JavaScript conferida. A revisão do pop-up substitui a observação anterior de ausência total de scripts e CTA superior desativado. Referência capturada em assets/referencia-popup-sem-dashboard.png.


## Navegação Equipe — 01/10/2026

Equipe na sidebar abre ../../Equipe/app/index.html (resolvido a partir da página HTML). Central visual de equipes de exemplo; detalhes em [Equipe/RESUMO.md](../Equipe/RESUMO.md). Os fluxos existentes desta seção foram preservados.



## Perfil — 02/10/2026

Link Perfil habilitado na sidebar. Visualização e edição local documentadas em ../Perfil/RESUMO.md; sem autenticação ou persistência. Demais comportamentos desta seção preservados.

## Menu de contas da sessão

O botão de conta no cabeçalho interno lista nome, e-mail e permissão. Adicionar uma conta abre o Login e preserva as contas já autenticadas. Selecionar outra conta abre seu Dashboard. Sair encerra a sessão de todas as contas.
````
