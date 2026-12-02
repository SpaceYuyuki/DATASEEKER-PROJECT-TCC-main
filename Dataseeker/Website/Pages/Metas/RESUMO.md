# Metas — estado atual

Revisado em 04/11/2026. Caminhos de código abaixo partem de Dataseeker.

`/metas` leva a `app/views/projetos/meta.html`. A página usa a sessão compartilhada e `app/views/components/metas-modal.js` para o pop-up; não há lógica de dados de metas.

Estado aprovado de descanso: quatro indicadores zerados, destaque menor para alcançadas, painel vazio sem CTA central e um CTA superior. Sem banner, tendências, minigráficos ou alertas recentes. Os zeros são fixos, não resultado de consulta. Criar nova meta abre o dialog de ausência de dashboards; X, Cancelar e Escape fecham, devolvendo foco. Criar meu primeiro dashboard permanece desativado.

Fluxo aprovado: dashboard → indicador → meta → acompanhamento → relatório/alerta. Uma meta pertence a um dashboard, que pode ter zero ou várias metas; nomes podem diferir. Relatório é o detalhamento da meta. Alertas serão automáticos por prazo/completude; a condição manual antiga está superada.

Pendentes: consultar dashboards/metas autorizados, formulário de personalização, CRUD, expansão das linhas, fórmulas, unidades, períodos, limites, frequência e permissões. Diferenciar vazio, carregamento, erro e ausência de dashboards. Estilos de linhas anteriores não significam listagem implementada. Referências de 28/09 e do pop-up de 30/09 permanecem registradas no histórico.

## Registros e continuidade

[Atualizações e histórico](../../../docs/ATUALIZACOES.md) · [Roteiro geral](../CONTINUIDADE.md). Esta revisão conferiu documentação e código; não repetiu os testes funcionais das entregas anteriores.

# Metas — fechamento de 22/11/2026

/metas exige conta e renderiza app/views/projetos/meta.ejs. A tela agora inclui menu-lateral.ejs com pagina: 'metas' e cabecalho.ejs com busca: 'metas'. O cabeçalho exibe o nome recebido do servidor e publica o contexto em data-busca-tipo.

A pesquisa real foi adicionada: campo → buscar-dashboards.js → GET /auth/metas?q=... → exigirConta → app/infra/metas.js → Metas/Dashboard/Equipe_Membros → { metas: [...] }. A autorização é herdada do dashboard: conta criadora ou participação na equipe. Não é uma pesquisa global de todas as metas.

Foram aplicados nome_meta, id_dashboard, índice, tabelas de vínculos e FK. metas-vinculos.sql já foi executado na mesma base cadastros_DS. O arquivo não deve ser executado novamente nessa base.

O campo deixou de ser desativado por um bloqueio provisório. A mensagem errada de Dashboard vinha de código antigo e novo executados juntos. O arquivo final contém uma só implementação; simulação do código atual confirmou apenas /auth/metas e “Nenhuma meta encontrada.” para lista vazia.

**Regressão encontrada no fechamento:** meta.ejs não carrega metas-modal.js, embora o script exista. O botão do modal continua disabled. É preciso restaurar o carregamento e repetir o teste manual; o funcionamento observado anteriormente não descreve esta versão final.

A lista de pesquisa não substitui o estado vazio nem os indicadores fixos da página. Persistência de novas metas, formulário, progresso, alertas e detalhamento continuam pendentes. Os resultados mostram ícone/nome, sem link para abrir a meta.

Estudo detalhado em [METAS-RESUMO](../../../app/views/projetos/METAS-RESUMO.md), [busca compartilhada](../../../app/views/components/BUSCA-RESUMO.md) e [banco](../../../database/RESUMO.md). Retomada e validações em [CONTINUIDADE](../CONTINUIDADE.md).

## Organização e retomada — 23/11/2026

A central é meta.ejs, renderizada por /metas. Busca usa /auth/metas e herda acesso do dashboard por criador ou membro. Criação e lista principal não foram integradas. O script do modal continua ausente no template conferido; a organização não corrigiu essa regressão.

Estudo junto da tela: [Metas](../../../app/views/projetos/METAS-RESUMO.MD). [Mapa das duas árvores](../../../docs/ORGANIZACAO.md). Histórico acima preservado; sem nova validação funcional nesta etapa.

## 26/11/2026 — Tema compartilhado

Implementados tema sincronizado com a Home e botão no cabeçalho tanto no template atual quanto nesta versão paralela. Indicadores, estado vazio, busca, menu de contas e aparência do modal acompanham a escolha. A falta de carregamento de metas-modal.js no template atual permanece pendente; adaptar suas cores não reativa o modal.

Consulte o [guia do tema](../../../app/views/components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. SQL, autenticação e rotas foram preservados; suítes antigas não foram repetidas.


## Polimento dos cabeçalhos — 27/11/2026

Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
