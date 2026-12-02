# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/Dashboard/RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
> Atualização 27/10/2026: cadastro e login reais concluídos. Páginas internas exigem sessão e possuem Sair; cabeçalho usa identidade da conta. Dados dos módulos continuam ilustrativos. Perfil não oferece mais edição local simulada. Guia: Website/Pages/Login/ETAPA-3.md, a partir da raiz Dataseeker. As referências antigas ao acesso demo/sem autenticação estão superadas.

# Dashboard — resumo e continuidade

## O que foi desenvolvido

- Tela em HTML/CSS com a identidade visual aprovada: fundo escuro, roxo/violeta, fonte Inter e layout em tela cheia.
- Sidebar com Dashboards, Metas, Equipe, Perfil, Contato e Manual; cabeçalho com busca e identificação ilustrativa.
- Banner e quatro cards vazios. O primeiro orienta a criação do primeiro dashboard; os demais são espaços reservados.
- Layout responsivo: quatro colunas em desktop amplo, duas em larguras intermediárias e uma no celular.
- HTML organizado com tags em linhas separadas e indentação de dois espaços. CSS com propriedades uma abaixo da outra.

## Arquivos e elementos importantes

| Arquivo | Responsabilidade |
| --- | --- |
| `app/index.html` | Estrutura, textos, ícones SVG e controles visuais. |
| `style/style.css` | Cores, dimensões, sidebar, banner, cards e adaptações responsivas. |
| `assets/logobranca.png` | Marca reutilizada das telas anteriores. |
| `assets/referencia-dashboard.png` | Referência aprovada; sua região ilustrativa é usada no fundo do banner por CSS. |

As variáveis `--sidebar` e `--gutter` controlam a largura da navegação e o espaçamento principal. `.dashboard-grid` organiza os cards; `.empty-card` apresenta o estado inicial; `.placeholder-card` é apenas decorativo, não carregamento de dados.

**Importante:** os cards não representam relatórios existentes. Busca, notificações e menus de módulos futuros permanecem desativados. Os dois CTAs de criação abrem o mesmo pop-up; gerar o dashboard ainda está desativado. “Olá, Kaique!” e “Empresa Exemplo” são dados ilustrativos. O acesso direto à página não é protegido por autenticação.

No celular, o fundo do banner é simplificado para manter a legibilidade. O bloco promocional removido da referência não foi recriado. O botão superior e o CTA dentro do primeiro card foram preservados conforme a imagem final.

## Como acessar e conferir

Home → Começar agora → escolha Pessoal ou Corporativo → Continuar → Acessar Dashboard (demo).

Também é possível abrir `app/index.html` diretamente. A marca DataSeeker retorna à Home. A apresentação foi conferida em desktop e celular; os dois caminhos do cadastro demo foram testados no navegador.

## Próximos passos

Atualização de 25/09/2026: o item Metas agora é um link para `../../Metas/app/index.html`, com retorno pela sidebar. A nova página apresenta somente exemplos estáticos. Veja [Metas/RESUMO.md](../Metas/RESUMO.md). Demais módulos futuros continuam desativados.

1. Integrar leitura do arquivo, identificação de abas/colunas/tipos e prévia de poucas linhas.
2. Definir seleção de aba, configuração de indicadores e tecnologia de análise/BI. Power BI não é requisito fixo; Databricks foi citado como alternativa, sem decisão final.
3. Desenvolver a configuração e visualização individual, mantendo a mesma identidade visual.
4. Após disponibilizar a API e a sessão, substituir o usuário ilustrativo e listar somente os dashboards acessíveis ao usuário.
5. Integrar os dois CTAs já ligados ao pop-up e tratar ausência de dados, carregamento e falhas como estados distintos.

**Decisões a preservar:** Dashboards é uma central de painéis. Metas permanece separado. Associação e permissões ainda precisam ser definidas. A origem vigente é um arquivo do computador; exigir relatório previamente pronto é uma proposta superada.

## Atualização de navegação — 28/09/2026

Projetos e Dados retirados da sidebar conforme a decisão mais recente em Tela Metas e fluxos. Banner e cards do Dashboard preservados. A mudança visual de Metas não altera o estado vazio deste painel.

## Navegação Equipe — 01/10/2026

Equipe na sidebar abre ../../Equipe/app/index.html (resolvido a partir da página HTML). Central visual de equipes de exemplo; detalhes em [Equipe/RESUMO.md](../Equipe/RESUMO.md). Os fluxos existentes desta seção foram preservados.


## Pop-up de criação — 02/10/2026

Referência vigente: conversa **Dashboards tela**, projeto TCC, ID `6ab326ff-5888-83e9-bd70-549b1e303cd8`. Última imagem em pop-up: nome, fonte de dados Excel/CSV, prévia e ações. Preservada a sidebar atual, sem Projetos/Dados.

- `app/index.html`: dialog acessível e dois acionadores.
- `style/criar-dashboard.css`: apresentação isolada, responsividade e estados de foco/arraste.
- `app/criar-dashboard.js`: abrir/fechar, retornar foco e selecionar/remover arquivo local. X, Cancelar e Escape fecham. O rascunho permanece ao reabrir; recarregar descarta tudo.
- Aceita visualmente `.xlsx`, `.xls` e `.csv`; arrastar para a área também apresenta o nome. Extensão é filtro de interface, não validação do conteúdo.
- **Provisório:** prévia é placeholder e Criar dashboard está desativado. Nenhum conteúdo é lido, enviado ou salvo. Sem API, autenticação ou criação simulada.

Conferidos no navegador: ambos os CTAs, Cancelar/X/Escape, retorno do foco, seleção/remoção de CSV de teste, desktop 1672 px e celular 390 px sem transbordamento horizontal. Script conferido com `node --check`. Arraste implementado, sem teste automatizado de arrastar arquivo.

### Continuidade técnica

Unificar o arquivo do input e do drop em um único estado antes da integração; hoje o drop apresenta somente o nome. Definir limites, validação no servidor, leitura/prévia e erros antes de habilitar a criação. Depois implementar seleção de aba, indicadores e visualização. Não acoplar a interface a uma plataforma de BI indefinida. O CTA interno de Metas aguarda integração. Preservar tags separadas, dois espaços e propriedades CSS em linhas separadas; sem EJS.


## Perfil — 02/10/2026

Link Perfil habilitado na sidebar. Visualização e edição local documentadas em ../Perfil/RESUMO.md; sem autenticação ou persistência. Demais comportamentos desta seção preservados.


## Dashboard individual / Power BI — 15/10/2026 (vigente)

Escopo corrigido pelo usuário: somente tela estática em HTML/CSS, sem novas funções, sem Node, sem SDK, sem integração e sem JavaScript nesta página. A imagem de referência orienta a composição, adaptada à identidade existente.

Arquivos: Dashboard/app/dashboard-pbi.html e Dashboard/style/dashboard-pbi.css. Abrir o HTML diretamente para conferir. Marca, sidebar, cabeçalho e fonte reutilizam os recursos do Dashboard. Botões Visualizar, Salvar dashboard e ferramentas permanecem desativados. Links HTML de navegação apontam às páginas já existentes. O pop-up e seu script foram restaurados ao estado anterior; não conduzem automaticamente à nova tela.

Contexto: conversa Dashboards tela, https://chatgpt.com/c/6ab326ff-5888-83e9-bd70-549b1e303cd8. Fluxo futuro previsto: nome + arquivo → painel individual → editor de relatório da ferramenta integrada → visualizar/salvar. A proposta de construir um assistente próprio Dados/Indicadores/Revisão foi superada para esta versão.

Esta tela representa a futura versão do DataSeeker com Power BI integrado, mas NÃO existe conexão funcional. powerbi-container é somente um ponto de montagem HTML reservado; seu conteúdo atual é ilustrativo, não o editor nativo nem uma reprodução exata garantida. Não lê arquivos, não transfere nome, não salva e não cria dashboards. Nenhum novo .ejs, controller ou rota.

Dados fixos: receitas mensais 32/38/40/42/46/50 mil = 248 mil; despesas 22/25/28/30/32/35 mil = 172 mil; resultado 76 mil. Atendimentos 320/240/140 são exemplos independentes. Nome do dashboard, nome do arquivo e identificação da conta são ilustrativos.

Para uma etapa futura, mediante pedido: preparar o modelo semântico no Power BI, definir permissões e licenciamento/capacidade, obter tokens pelo backend e substituir a área ilustrativa pelo relatório incorporado. Implementar carregamento/erro, modos de edição/visualização, salvar com confirmação real e persistir referências. Nenhuma dessas etapas foi implementada agora. No produto mantém-se Dashboard; a área de criação visual corresponde tecnicamente ao editor de relatório. Workspace organiza os itens, não é o editor.

Referência técnica consultada: https://learn.microsoft.com/en-us/javascript/api/overview/powerbi/create-edit-report-embed-view .


### Acesso ao exemplo — 15/10/2026

Adicionado o link Visualizar exemplo no pop-up de criação. Abre dashboard-pbi.html sem preencher nome ou selecionar arquivo. É somente navegação HTML; não valida, envia, cria ou salva dados. Criar dashboard continua desativado.



02/11/2026 — Dashboard: corrigido o enquadramento da arte no banner. A faixa reproduz apenas os monitores da referência, sem mostrar parte do botão da seção seguinte.

## Menu de contas da sessão

O botão de conta no cabeçalho interno lista nome, e-mail e permissão. Adicionar uma conta abre o Login e preserva as contas já autenticadas. Selecionar outra conta abre seu Dashboard. Sair encerra a sessão de todas as contas.
````
