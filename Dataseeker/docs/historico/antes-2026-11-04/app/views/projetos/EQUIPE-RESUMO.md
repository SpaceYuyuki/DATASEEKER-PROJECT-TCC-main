# Registro histórico — não usar como estado atual

Documento original: `app/views/projetos/EQUIPE-RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
> Atualização 27/10/2026: cadastro e login reais concluídos. Páginas internas exigem sessão e possuem Sair; cabeçalho usa identidade da conta. Dados dos módulos continuam ilustrativos. Perfil não oferece mais edição local simulada. Guia: Website/Pages/Login/ETAPA-3.md, a partir da raiz Dataseeker. As referências antigas ao acesso demo/sem autenticação estão superadas.

# Equipe — visão geral e continuidade

## Caminhos ativos

- app/views/projetos/equipe.html: seletor com somente Análise de Dados; Entrar agora é um link para equipe-detalhes.html.
- app/views/projetos/equipe-detalhes.html: visão geral estática da equipe.
- static/equipe-detalhes.css: estilos próprios; compartilha dashboard.css e equipe.css.
- A rota /equipe continua com seu destino atual. Nenhuma rota de servidor foi acrescentada. Arquivos em coisas velhas estão fora de uso e não foram alterados.

## Fonte e decisões — 23/10/2026

Conversa Criar preview de equipes, https://chatgpt.com/c/6abf0c8f-c3d8-83e9-b22d-8ec2f9df4ed0. Modelo consultado: Painel DataSeeker — Análise de Dados. Captura documental no workspace: references/equipe-interna-referencia-captura.png. O pedido atual substitui os exemplos preenchidos de dashboards, metas, resumo e atividade pelo estado de descanso. Sem controles de gestor, criação, edição, exclusão, convites ou configurações.

## Pronto

Navegação por link do seletor à visão geral e retorno por Equipes. Cabeçalho/sidebar da aplicação. Composição com dashboards, metas e atividade à esquerda; membros e resumo à direita. Mensagens vazias, duas contagens zero e última atualização Sem atividade. Membros ilustrativos da imagem, com iniciais em vez de fotografias. Links Visão geral, Dashboards, Metas e Membros levam às seções desta mesma página; não simulam abas funcionais nem mudam de equipe. HTML com tags separadas e indentação de dois espaços; CSS com propriedades em linhas próprias.

## Provisório

Equipe, cinco membros e identificação de usuário são exemplos fixos. O estado vazio é visual, não resultado de consulta. Nenhum JavaScript, API, autenticação, armazenamento ou EJS novo. Não há cálculo, progresso, horários fictícios, registro de eventos ou definição real de papéis. Os cinco membros da referência não indicam vínculos reais.

## Continuidade funcional

1. Definir identificador e acesso à equipe na futura integração Node/DAO; validar autorização no servidor.
2. Carregar apenas dashboards compartilhados com a equipe e metas relacionadas a esses dashboards; não exibir dados globais como se fossem da equipe.
3. Diferenciar consulta vazia, carregamento, erro e acesso negado. Substituir os estados de descanso somente quando existirem dados autorizados.
4. Calcular o resumo a partir dos mesmos dados das seções. Última atualização e atividade devem vir de eventos reais, sem atividade gerada pela simples visita.
5. Substituir membros/identificação ilustrativos pelos dados reais; papéis exibidos não concedem permissão.
6. Aprovar eventuais páginas exclusivas de Dashboards/Metas/Membros antes de substituir as âncoras. Administração depende de escopo próprio.

## Verificação

Conferidos visual desktop e celular (390 px), sem transbordamento horizontal; navegação Entrar, retorno Equipes e âncora Membros. Página sem scripts e com cinco seções, incluindo membros; contagens vazias coerentes.
````
