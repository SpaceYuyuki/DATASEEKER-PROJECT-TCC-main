# Equipe — estado atual

Revisado em 04/11/2026. Caminhos de código abaixo partem de Dataseeker.

`/equipe` leva a `app/views/projetos/equipe.html`. Há um único card ilustrativo, Análise de Dados. Entrar leva a `equipe-detalhes.html`; filtros e menu de gestão continuam desativados. A sessão é real, mas equipe, membros e contagens não vêm do banco.

A tela interna possui seções de dashboards, metas, atividade, membros e resumo. Dashboards/metas/atividade estão em descanso; membros são exemplos. Links internos são âncoras da mesma página, sem abas funcionais ou gestão. Ver [resumo da tela interna](../../../app/views/projetos/EQUIPE-RESUMO.md).

Pendentes: vínculos de contas/equipes/projetos, autorização no servidor, listagem real, filtros, ordenação, criação, convites e gestão de membros. Não acrescentar canais, chats ou arquivos recentes: essas propostas foram rejeitadas. O número de membros do exemplo não define cardinalidade ou requisito de negócio.

## Registros e continuidade

[Atualizações e histórico](../../../docs/ATUALIZACOES.md) · [Roteiro geral](../CONTINUIDADE.md). Esta revisão conferiu documentação e código; não repetiu os testes funcionais das entregas anteriores.

# Equipe — fechamento de 22/11/2026

A central já foi convertida para app/views/projetos/equipe.ejs. GET /equipe usa exigirConta e envia nome: req.conta.nome. O menu lateral recebe pagina: 'equipe', com destaque correto. A URL antiga equipe.html redireciona para /equipe.

O cabeçalho compartilhado já está incluído. Como a chamada ainda não passa busca: 'equipes', a busca assume dashboards. O script atual só permite dashboards/metas e não existe /auth/equipes. A próxima etapa é criar a pesquisa de equipes com consulta autorizada, resposta e mensagens próprias, não apenas trocar o placeholder.

O card Análise de Dados, contagens, membros e iniciais continuam ilustrativos. Entrar abre /app/views/projetos/equipe-detalhes.html, um HTML protegido por sessão, mas sem identificação da equipe pela URL nem consulta do vínculo de acesso. Não confundir esse exemplo com uma equipe real carregada do banco.

Equipe já existe no banco e Equipe_Membros foi criada na etapa de vínculos de Metas. Não criar outro banco nem outra tabela Equipe por causa da busca. Conferir o uso dos membros e a política de listagem antes de implementar o endpoint.

O HTML interno é candidato à migração para EJS porque repete menu/cabeçalho, mas deve ser avaliado junto com identidade e autorização da equipe. O [guia técnico de Equipe](../../../app/views/projetos/EQUIPE-RESUMO.md) explica central e detalhes. A ordem de implementação e os critérios de conversão estão em [CONTINUIDADE](../CONTINUIDADE.md).

Verificação local com conta simulada: /equipe respondeu 200 e gerou data-busca-tipo="dashboards"; /auth/equipes respondeu 404. São evidências do que falta, não de conclusão da busca de equipes.

## Organização e retomada — 23/11/2026

A central é equipe.ejs, renderizada por /equipe; equipe-detalhes.html é a tela interna. A busca própria de equipes falta: não existe /auth/equipes e o cabeçalho ainda assume dashboards. O card ilustrativo não é listagem real.

Estudo junto da tela: [Equipe](../../../app/views/projetos/EQUIPE-RESUMO.md). [Mapa das duas árvores](../../../docs/ORGANIZACAO.md). Histórico acima preservado; sem nova validação funcional nesta etapa.

## 26/11/2026 — Tema compartilhado

Implementados tema sincronizado com a Home e controle na central atual, nesta versão paralela e na tela equipe-detalhes.html. Cards, filtros, membros e painéis internos acompanham a preferência do navegador. A busca própria de Equipe e a integração dos dados ilustrativos permanecem pendentes.

Consulte o [guia do tema](../../../app/views/components/TEMA-RESUMO.md). Os 10 testes focados passaram; Conferência visual concluída em desktop e celular, incluindo alternância entre abas e navegação. Nenhuma mudança de SQL, autenticação ou rotas foi feita.


## Polimento dos cabeçalhos — 27/11/2026

Removidos os botões de notificações de todas as telas internas e do cabeçalho compartilhado. Retirados também os símbolos SVG e estilos exclusivos do sino. Menu de contas alinhado à direita; no celular, o cabeçalho reserva somente as colunas da conta e do tema. As buscas das demais páginas continuam como estavam.

Tema, logos originais e ações da conta preservados. A captura original da Home permanece intacta, inclusive os elementos fotografados; ela não é um controle da página. Nenhuma mudança em rotas, autenticação, SQL ou integração. Pendências funcionais anteriores continuam separadas desta correção.

Validação desta correção: 11 entradas internas renderizadas em prévia local isolada, todas sem sino; as três entradas de Perfil/Contato sem busca e as outras oito com o campo preservado. Perfil e Contato conferidos em desktop, Perfil paralelo e Contato em 390 px, Dashboard em 390 px; menu de contas e alternância claro/escuro funcionando. Nenhuma integração com MySQL ou autenticação real foi exercitada nessa prévia.
