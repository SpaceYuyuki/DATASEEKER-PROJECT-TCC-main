# Banco de autenticação — guia de estudo

Revisado em 04/11/2026 por leitura de `database.sql`, `auth-sessoes.sql`, DAO, controller e configuração. Não foi consultado o esquema nem o conteúdo do MySQL em execução. A base local registrada é `cadastros_DS`; a aplicação usa `DB_NAME` do ambiente.

## O papel de cada tabela

| Tabela | Campos | Uso |
| --- | --- | --- |
| Pessoal | `id_pessoal`, `nome_pessoal`, `email_pessoal`, `senha_pessoal`, `ROLE` | Conta pessoal. O campo senha armazena hash bcrypt. |
| Corporativo | `id_corp`, `nome_corp`, `email_corp`, `senha_corp`, `cargo`, `empresa`, `ROLE` | Conta corporativa. `nome_corp` é o responsável; empresa é texto, não uma chave de equipe. |
| dataseeker_sessions | `session_id`, `expires`, `data` | Sessão persistente: identificador, expiração e conteúdo serializado. |

No SQL versionado, nomes têm 50 caracteres, e-mails/senhas 100, cargo 20, empresa 200 e ROLE 20. IDs das contas são inteiros autoincrementais. `empresa` tem UNIQUE; e-mails não têm restrição UNIQUE no SQL. O DAO serializa cadastros da aplicação com GET_LOCK e verifica e-mail nas duas tabelas dentro de uma transação. Escritas externas precisam respeitar a mesma regra; não existe uma restrição SQL única abrangendo as duas tabelas.

O cadastro força `ROLE = user`. Cargo/empresa não concedem administração nem criam equipe. O SQL legado também contém Equipe, Contato e Metas, mas sua presença não significa que esses módulos estejam integrados. Projeto está comentado sem colunas; Metas usa `id_projeto`, diferente do conceito aprovado de meta vinculada a dashboard. Esse modelo de negócio deve ser revisto antes da integração.

## Cadastro e consulta

`Config/banco.js` mantém um pool mysql2/promise. `app/infra/contas.js` usa parâmetros SQL. Cadastro valida no controller, gera bcrypt custo 12, adquire trava por base, inicia transação, verifica duplicidade, insere e confirma. Falha desfaz a transação; a conexão e a trava são liberadas.

`buscarPorEmail` une Pessoal/Corporativo e padroniza os nomes em id, tipo, nome, email, senha_hash, papel, empresa e cargo. Retorna conta apenas quando encontra exatamente uma. `buscarPorId` usa **id e tipo juntos**, porque IDs iguais podem existir nas duas tabelas. Login compara a senha recebida com o hash; hash não é senha reversível e não é devolvido pela API.

## Sessões e várias contas

`Config/sessao.js` usa express-session com express-mysql-session. O driver pode criar `dataseeker_sessions`; o SQL equivalente está em [auth-sessoes.sql](auth-sessoes.sql). Não é criada uma tabela por conta.

O cookie `dataseeker.sid` guarda um identificador assinado. O conteúdo de sessão fica no servidor: `conta` é o par id/tipo ativo; `contas` contém os pares já autenticados; `inicio` controla o limite absoluto; `csrf` protege operações, além dos metadados do cookie. Não há hash de senha nessa sessão.

Login válido regenera o ID; preserva as contas e o início da sessão anterior ainda válida. Alternar só aceita conta que já consta nessa sessão e ainda existe no banco. `/auth/eu` retorna a conta ativa e a lista das contas autenticadas na sessão, sem hashes. Não consulta uma conta arbitrária por ID fornecido pelo cliente.

Inatividade: 30 minutos; limite absoluto: 8 horas. O armazenamento verifica sessões expiradas a cada 5 minutos; o middleware também confere validade ao acessar recursos privados. Sair destrói a sessão inteira, incluindo todas as contas adicionadas, e remove o cookie. Não apaga cadastros.

## Configuração e reprodução

Variáveis: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD e DB_NAME; SESSION_SECRET para assinatura, APP_ORIGIN para origem permitida. Use `.env.example`; nunca copie segredos para documentação.

`database.sql` é o esquema legado versionado, não uma migração idempotente: contém CREATE DATABASE/CREATE TABLE sem IF NOT EXISTS. Não executar indiscriminadamente sobre uma base existente. A etapa 3 acrescentou somente a tabela de sessões. Para uma base nova, revisar o esquema necessário e as permissões antes de provisionar; o arquivo antigo não descreve um modelo final de equipes/projetos/BI.

`npm test` usa banco simulado. `npm run test:login:mysql` cria/remove contas temporárias na base configurada, pode avançar AUTO_INCREMENT e não deve ser usado em produção. A informação de base sem contas registrada em 27/10 é histórica; não descreve a quantidade atual.

## Direção futura

MySQL continua guardando autenticação e informações do sistema; Sheets fornecerá dados analíticos e Power BI os relatórios. IDs externos de planilha/relatório deverão estar vinculados aos registros locais de equipe/projeto. Tabelas, cardinalidades, credenciais das APIs e permissões ainda precisam ser definidas. Nenhum vínculo ou integração foi criado nesta revisão.

[Guia de autenticação](../Website/Pages/Login/ETAPA-3.md) · [Atualizações](../docs/ATUALIZACOES.md).

## Busca de dashboards — 10/11/2026

Implementada no cabeçalho de /dashboard (app/views/projetos/dashboard.html) e na versão paralela Website/Pages/Dashboard/app/index.html. JS compartilhado em app/views/components/buscar-dashboards.js; CSS em static/buscar-dashboards.css. Digite parte do nome: resultados aparecem sob o campo; limpar, Escape ou clicar fora fecha a lista. A grade de descanso permanece intacta. O resultado de teste mostra ícone/nome e não abre relatório.

Fluxo: campo → GET /auth/dashboards?q=... → app/routes/dashboards.js → app/infra/dashboards.js → MySQL. Sessão obrigatória, SQL parametrizado, até 20 resultados ordenados, 100 caracteres por busca e espera de 250 ms entre digitações. Consulta vazia, ausência, falha e carregamento têm tratamentos distintos. Nomes são inseridos como texto, sem interpretar HTML.

**Provisório:** Metas armazena somente o objeto de teste com ROLE = 'Dashboard teste', mes_meta = nome e id_projeto = 0 (sentinela de teste, não vínculo real). Sem nova tabela/coluna. Metas reais não são resultados. O fantasma é visível às contas autenticadas porque é um exemplo compartilhado sem dados privados. Não usar este adaptador para dados reais: o catálogo futuro deverá consultar apenas dashboards acessíveis à conta recebida. A interface aceita qualquer nome retornado pela API; criação real, vínculos e autorização do catálogo continuam pendentes. Não há lista fixa de nomes no navegador.

**Teste manual pendente:** entrar no site, acessar /dashboard e pesquisar “fantasma”, “Dashboard” e um nome inexistente; limpar o campo e usar Escape. Registro criado no MySQL: id_meta = 1, Dashboard fantasma. Mantido aguardando teste e autorização expressa para remoção, conforme pedido. Não há remoção automática no início do servidor nem recriação automática.

Após autorização explícita, remover somente o registro de teste com SQL parametrizado, conferindo id_meta = 1, ROLE = 'Dashboard teste', mes_meta = 'Dashboard fantasma' e id_projeto = 0. Preservar busca, estilos e rota. O registro não é recriado automaticamente.

Validação: testes existentes de sessão/páginas passaram; teste da nova rota cobre sessão, termo inválido, outro nome de dashboard, lista vazia e falha sem vazamento SQL. Consulta no MySQL conferiu nome parcial, maiúsculas, ausência, porcentagem, sublinhado e tentativa de SQL como texto literal. Teste visual/manual pelo usuário ainda pendente. O teste isolado foi executado e posteriormente retirado a pedido do usuário; os testes anteriores de autenticação/páginas permanecem.

## Correção da execução da busca — 10/11/2026

Confirmado: Dashboard fantasma já persistido em Metas, id_meta 1, e encontrado pela consulta real. A instância na porta 3000 retornava HTTP 404 para /auth/dashboards: processo antigo sem carregar a nova rota. Reiniciar o Node após adicionar rotas; atualizar o navegador. Não duplicar o registro nem criar outra tabela. Retirados tests/dashboards.test.cjs, database/dashboard-fantasma.cjs, script npm test:busca e a injeção de catálogo exclusiva do teste. Busca e registro mantidos. Remoção do registro ainda depende da autorização após teste.

## Etapa concluída — 10/11/2026

Usuário confirmou o funcionamento da busca e autorizou a remoção do fantasma. Excluído somente o registro id_meta 1, com nome Dashboard fantasma, marcador Dashboard teste e id_projeto 0. Retirados o campo teste da resposta, o sufixo visual de teste e o marcador exclusivo do fantasma na consulta. Os auxiliares de criação/remoção e teste já haviam sido excluídos. Nenhum ícone/HTML exclusivo ficou na página: o ícone de resultado é genérico da busca.

Preservados campo, CSS, JS, rota autenticada e consulta parametrizada. O adaptador provisório agora aceita registros marcados ROLE = Dashboard e id_projeto = 0 em Metas; não há nenhum dashboard criado por esta entrega. Não converte metas comuns em dashboards. Quando o catálogo real for implementado, substituir este adaptador e aplicar os vínculos/permissões da conta. Criação real continua pendente. O estado sem resultados após a remoção é esperado. Este registro substitui as pendências anteriores de teste e autorização de remoção.

# Banco — autenticação e vínculos de Metas em 22/11/2026

Os scripts desta pasta e database.sql da raiz usam a mesma base cadastros_DS quando executados com essa seleção. Um arquivo SQL é uma sequência de comandos, não o banco que está em execução. Node usa as tabelas existentes por Config/banco.js; não importa arquivos SQL automaticamente ao receber uma pesquisa.

## Estrutura acrescentada e confirmada durante a sessão

| Estrutura | Papel |
| --- | --- |
| Metas.nome_meta VARCHAR(100) NULL | Nome pesquisável de uma meta. |
| Metas.id_dashboard INT NULL | Vínculo da meta com o dashboard. |
| idx_metas_dashboard_nome (id_dashboard, nome_meta) | Índice composto criado nesta etapa. |
| Dashboard | Identifica um dashboard, seu nome, conta criadora e equipe opcional. |
| Equipe_Membros | Liga uma equipe a uma conta pessoal ou corporativa. |
| fk_metas_dashboard | Exige que um id_dashboard não nulo de Metas exista em Dashboard. |

O servidor observado nesta sessão é MariaDB 10.4.32, InnoDB e collation utf8mb4_general_ci. As tabelas e constraints foram conferidas após o usuário aplicar a migração. No fechamento documental não foi repetida uma consulta ao banco real.

## Scripts e ordem de aplicação

database.sql continua na raiz com a estrutura inicial e o ALTER de Metas acrescentado ao fim. database/metas-vinculos.sql contém USE cadastros_DS, criação de Dashboard e Equipe_Membros e a FK de Metas. Ele **já foi executado** na base usada nesta sessão; não executar novamente nessa base.

Para um ambiente novo, o procedimento a documentar é: revisar/criar a estrutura inicial com o ALTER de Metas, depois executar metas-vinculos.sql uma única vez. A tabela de sessões é administrada pela biblioteca express-mysql-session; auth-sessoes.sql documenta sua estrutura. Nenhuma importação entre scripts é implícita. A criação automática da tabela de sessões não significa que o driver execute os demais arquivos SQL.

Os scripts atuais não são idempotentes: CREATE TABLE e ADD CONSTRAINT repetidos podem falhar. Ainda falta um histórico versionado de migrações e um procedimento de instalação reproduzível. Não corrigir isso escondendo indiscriminadamente erros com IF NOT EXISTS.

## Como ler as constraints

Dashboard exige exatamente uma conta criadora: id_pessoal preenchido e id_corp nulo, ou o contrário. Seu id_equipe é opcional. As FKs ligam os IDs às tabelas existentes Pessoal, Corporativo e Equipe.

Equipe_Membros exige uma equipe e exatamente uma conta, pessoal ou corporativa. UNIQUE(id_equipe, id_pessoal) e UNIQUE(id_equipe, id_corp) impedem repetir a mesma participação para o tipo correspondente. O mesmo número em contas de tipos diferentes não representa a mesma identidade.

PRIMARY KEY identifica cada linha; AUTO_INCREMENT gera o ID local. FOREIGN KEY impede referência a uma linha inexistente. CHECK expressa a condição entre colunas. UNIQUE impede duplicidade na combinação indicada. As constraints não substituem a autorização da requisição.

## Pesquisa de Metas e acesso

app/infra/metas.js une Metas a Dashboard. A pesquisa aceita a meta se a conta for criadora do dashboard ou se existir uma linha de Equipe_Membros para a equipe daquele dashboard e a mesma conta. O SQL usa três valores preparados: termo, conta.id e conta.id.

LOCATE procura trecho literal de nome; o comportamento de letras depende da collation. EXISTS evita duplicar metas ao verificar participação. O retorno contém id, nome e id_dashboard, ordenado por nome/id, no máximo 20 itens. O endpoint é /auth/metas; exige sessão e retorna { metas: [...] }.

nome_meta e id_dashboard ainda aceitam NULL. A FK não impede uma meta sem dashboard quando o campo é NULL. A consulta com INNER JOIN exclui esses registros; não é uma migração de conteúdo. id_projeto continua INT NOT NULL sem uma tabela Projeto definida no script. Resolver esse legado antes de criar metas reais pelo sistema; não adotar um valor sentinela por conveniência.

O índice começa por id_dashboard e pode apoiar o vínculo. Ele não garante que LOCATE sobre parte arbitrária de nome seja uma pesquisa eficiente por índice. Medir com EXPLAIN e volume representativo antes de escolher outra estratégia; não acrescentar índices sem verificar o plano.

## Dashboard não está completamente migrado

app/infra/dashboards.js ainda lê a tabela Metas pelos marcadores ROLE = 'Dashboard' e id_projeto = 0, usando mes_meta como nome. Ele não usa Dashboard nem filtra acesso da conta. A nova estrutura de vínculo não altera esse adaptador automaticamente.

O objeto de teste Dashboard fantasma foi removido anteriormente. As instruções antigas para pesquisar/remover esse objeto estão preservadas apenas como histórico. Não recriar ou executar novamente comandos de exclusão antigos.

## Autenticação preservada

Pessoal e Corporativo guardam contas; senhas são hashes bcrypt. A conta é identificada por id e tipo. O DAO de contas padroniza as duas tabelas e serializa cadastros para evitar e-mail duplicado na aplicação. A base não possui uma UNIQUE única de e-mail abrangendo as duas tabelas; escritas externas precisam ser revistas com essa limitação.

dataseeker_sessions guarda sessões, não uma tabela por usuário. A sessão contém conta ativa, contas já autenticadas, início e CSRF, sem hashes de senha. Sair destrói a sessão completa. Dados de configuração e segredos permanecem no ambiente e não devem entrar no relatório.

## Validações e próximos estudos

Durante a sessão, o DAO proposto foi conferido com tabelas temporárias privadas da conexão: criador, membro, ambos os tipos de conta, ausência de acesso e texto literal. Não houve persistência de dados de demonstração. O teste final HTTP do endpoint usou termo vazio e conta simulada; não comprova uma consulta não vazia na base real.

Veja [Metas](../app/views/projetos/METAS-RESUMO.md), [verificações](../docs/VERIFICACOES-2026-11-22.md) e [revisões](../docs/REVISOES.md).


## Organização dos arquivos — 23/11/2026

Os SQL permanecem nos caminhos atuais, pois têm responsabilidades diferentes; não são bancos duplicados. O relatório de [verificações](../docs/VERIFICACOES-2026-11-22.md) agora está no caminho citado. [Mapa geral](../docs/ORGANIZACAO.md). Esta etapa não consultou nem modificou o MySQL.
