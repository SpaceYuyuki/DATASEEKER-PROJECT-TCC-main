# Registro histórico — não usar como estado atual

Documento original: `RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
## Estado vigente — autenticação concluída (27/10/2026)

Revisão de legibilidade: removida duplicação de interações entre Login e Cadastro (96 → 79 linhas nos três scripts envolvidos). Middleware de recursos públicos reutilizado. Fluxo e roteiro para estudo em Website/Pages/Login/ROTEIRO-ESTUDO.md. Sem alteração de regras, banco, dependências ou layout.

Cadastro pessoal/corporativo, comparação de hash, sessão MySQL, logout, expiração, CSRF, limites de tentativas e proteção de HTMLs privados implementados. Removido o acesso demo que pulava login. Contas reais têm somente o papel user; não há concessão de administração por cargo. API /auth/eu retorna apenas a própria conta. Os módulos internos continuam ilustrativos.

Guia principal: Website/Pages/Login/ETAPA-3.md (caminho a partir de Dataseeker). Ele explica a ordem de leitura, rotas, responsabilidades, testes, mudanças no banco e preparação de produção. Iniciar com npm start; conferir com npm test e npm run test:login:mysql. Registros antigos que descrevem Login/Cadastro apenas visuais ou sem sessão são históricos e estão superados.

## Atualização vigente — Login, etapa 2 (27/10/2026)

Verificação de contas implementada e testada no MySQL local cadastros_DS. O e-mail é consultado em Pessoal/Corporativo e a senha é comparada com o hash. Frontend simplificado; sessão e acesso protegido continuam pendentes. Os registros anteriores de Login somente visual ou resposta 501 estão superados.

Testes automatizados passaram com banco simulado e real. Os registros temporários foram desfeitos; a base permanece sem contas. A interface mostrou corretamente a recusa de conta inexistente. Não houve alteração do esquema nem execução do database.sql antigo.

Guia de estudo: Website/Pages/Login/ETAPA-2.md (a partir da raiz Dataseeker). Comandos: npm ci, npm start, npm run test:login e npm run test:login:mysql. Node 22.9+; .env configurado localmente e ignorado pelo Git. Próxima etapa: sessão/logout e proteção; o cadastro real também precisa gravar hashes antes do uso normal.

# Integração Node — 15/10/2026

## Incorporado

- Estrutura de `Dataseeker-V0.1 (2).zip`: controllers, infra, middlewares, routes, views/auth, views/components, views/projetos, assets, static, Express, entrada Node, manifests e SQL.
- `Config` mantém a grafia existente; no Windows corresponde a `config` do ZIP. A entrada usa `Config` para compatibilidade com sistemas sensíveis a maiúsculas.
- `Controllers` e toda a árvore `Website/Pages` preservadas. Nenhuma tela removida ou substituída.
- A Home recebida difere da atual apenas nos caminhos de CSS/imagens. O CSS é idêntico. Ambos foram mantidos.
- Configuração EJS e carregamento `express-load` de routes → infra mantidos conforme pedido explícito mais recente. Dependência EJS acrescentada ao manifesto e lockfile.
- Revisão solicitada: removida a renderização EJS acrescentada à Home, o registro do motor para HTML e as rotas de Home. O ZIP não continha esse controller. Mantidas as configurações EJS recebidas; Home permanece HTML, com abertura direta. Não foram criados arquivos `.ejs`.
- Caminhos resolvidos a partir da aplicação, independentemente do diretório de execução; links de Login/Cadastro corrigidos na nova Home.
- SQL com correções de sintaxe e chaves estrangeiras; original preservado em `references/integracao/database-original.sql`. Projeto, recebido sem colunas, permanece como pendência comentada.

## Executar

Para trabalhar na Home, abrir diretamente `Website/Pages/Home1/app/index.html`; não é necessário iniciar o servidor. A configuração EJS permanece preparada, sem renderizar a Home. Para as demais rotas adicionadas na integração anterior, continuam disponíveis `npm ci`, `npm start` e a variável `PORT`.

Rotas remanescentes: `/login`, `/cadastro`, `/dashboard`, `/metas`, `/equipe` e `/perfil`. `/`, `/home` e `/app/views/projetos/home.html` não possuem rota no servidor. Os HTMLs permanecem disponíveis diretamente no disco; os anteriores também são servidos sob `/Website/Pages`.

## Verificação e pendências

`npm test` percorre páginas, links e recursos locais e verifica que arquivos internos não são publicados. O teste verifica também a ausência de rotas e do registro HTML/EJS acrescentados à Home. Interfaces e comportamentos demo existentes foram preservados.

Autenticação, DAO, persistência, processamento de planilhas e regras de Metas continuam pendentes. Pastas estruturais vazias não representam funcionalidades prontas.

SQL não executado pelo servidor nem validado em MySQL/MariaDB local. O modelo recebido usa `id_projeto` em Metas, enquanto a decisão vigente vincula metas a dashboards: revisar antes de integrar o banco.

A restrição anterior de não usar EJS foi superada nesta integração pelo pedido explícito do usuário de manter suas configurações.


## Organização de diretórios — 19/10/2026

A Home principal está em Website/Pages/Home1/app/index.html, junto das demais páginas. A cópia recebida na integração foi movida de app/views/projetos/home.html para references/integracao/home-recebida/home.html, apenas como referência histórica. Seu conteúdo e os caminhos relativos foram preservados. A pasta projetos vazia foi retirada. Home1 mantém o nome para preservar todos os links existentes. Nenhuma alteração visual, funcional, de configuração ou de rotas.

O arquivo tests/pages.test.cjs é uma verificação de desenvolvimento adicionada na integração: executado por npm test, confere páginas, links, recursos e respostas de rotas. Não é uma página nem é carregado por elas. Os arquivos .gitkeep são marcadores para versionar pastas vazias, sem lógica executável. Ambos foram preservados; esta organização não acrescenta testes nem funcionalidades.


### Decisão final: uma única Home — 19/10/2026

Por pedido explícito do usuário, a cópia histórica references/integracao/home-recebida/home.html e seu resumo foram excluídos. A única Home da aplicação é Website/Pages/Home1/app/index.html, preservada sem alterações. Os registros anteriores de duas versões ou de cópia histórica estão superados. Nenhum link, estilo ou comportamento foi alterado.


### Revisão da organização — 19/10/2026

Texto de planejamento Controllers/controllers.txt movido, sem alterações, para app/controllers/controllers.txt, junto da estrutura atual de controllers. Pasta antiga vazia retirada. Demais arquivos da aplicação mantidos em seus locais; nenhuma modificação de código, configuração ou caminhos internos.

Comparação da Home excluída no Git com Website/Pages/Home1/app/index.html: HTML equivalente após normalizar caminhos e espaços; JavaScript inline idêntico após normalizar quebras de linha; CSS equivalente, com diferença apenas de quebras de linha. Não havia funcionalidade exclusiva a migrar. A exclusão não incluiu migração de funções.

## Visão geral interna da equipe — 23/10/2026

Implementada em app/views/projetos/equipe-detalhes.html, com static/equipe-detalhes.css. Entrar em app/views/projetos/equipe.html leva à nova tela. Dashboards, metas, resumo e atividade em descanso; membros são exemplos da referência. Links internos são âncoras, sem novas funcionalidades ou rotas. Guia vigente completo: app/views/projetos/EQUIPE-RESUMO.md. Os direcionamentos antigos que dizem que a tela interna ainda não existe estão superados. Pastas coisas velhas não foram utilizadas nem alteradas.


## Login — etapa 1 (27/10/2026)

Implementada a comunicação do formulário existente com POST /auth/login. A rota usa express.json, chama app/controllers/auth.js e valida presença e tipo de Login/Senha. Dados válidos recebem 501 com aviso de autenticação pendente; não há banco, hash, sessão ou proteção dos dashboards nesta etapa. O frontend mostra carregamento, impede envios repetidos e trata falhas de comunicação. GET /login e o demo existentes foram preservados. Sem alterações de layout ou arquivos históricos.

Executar npm ci e npm start na raiz Dataseeker, abrir http://localhost:3000/login e usar dados fictícios. Testes específicos: npm run test:login. Roteiro de estudo: Website/Pages/Login/ETAPA-1.md. Próxima etapa: definir o identificador e integrar consulta da conta/comparação do hash. O comportamento anterior de somente exibir um aviso local no Login está superado.
````
