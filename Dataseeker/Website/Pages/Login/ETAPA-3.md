# Etapa 3 — cadastro, sessão e saída

Atualizado em 04/11/2026, incluindo o menu de múltiplas contas observado no código. [Banco: tabelas, campos e restrições](../../../database/RESUMO.md).

Para estudar por etapas, use primeiro o [roteiro de leitura](ROTEIRO-ESTUDO.md). Login e Cadastro agora configuram prepararFormularioAuth em auth-api.js, que concentra as interações repetidas. O restante deste fluxo permanece válido.

## O fluxo completo

1. A pessoa escolhe cadastro Pessoal ou Corporativo e preenche o formulário.
2. O servidor valida os campos, verifica duplicidade e grava a senha como hash bcrypt (custo 12).
3. O cadastro retorna ao Login com a mensagem de confirmação. Não entra automaticamente.
4. No login correto, o servidor troca o identificador da sessão, salva a identidade no MySQL e envia um cookie ao navegador.
5. O navegador abre o Dashboard. As páginas privadas exigem uma sessão válida.
6. Sair destrói a sessão no servidor e remove o cookie. O identificador antigo deixa de funcionar.

## Ordem de leitura do código

| Arquivo a partir de Dataseeker | Responsabilidade |
| --- | --- |
| app/views/components/auth-api.js | Envia os POSTs com o token de proteção CSRF. |
| app/views/components/cadastro.js | Lê o formulário e mostra o resultado do cadastro. |
| Website/Pages/Login/app/login.js | Envia credenciais e navega apenas após sucesso. |
| app/routes/auth.js | Define URLs, parser JSON e limites de tentativas. |
| app/controllers/auth.js | Valida cadastro, compara hash, cria sessão, devolve conta ativa/lista autenticada, alterna contas e encerra sessão. |
| app/infra/contas.js | Consulta/grava com parâmetros SQL; transação e trava evitam cadastros simultâneos com o mesmo e-mail. |
| Config/banco.js | Mantém o pool de conexões MySQL. |
| Config/sessao.js | Configura cookie, tempo e armazenamento de sessões. |
| app/middlewares/autenticacao.js | Confere CSRF, validade da sessão e existência da conta. |
| Config/express.js | Monta a aplicação e protege arquivos privados antes de servi-los. |
| app/views/components/sessao.js | Mostra a identidade, lista/alternância de contas e Sair. |

Não tente decorar todos os arquivos. Estude primeiro Cadastro → controller → DAO; depois Login → sessão; por último middleware → logout.

## Conceitos em poucas palavras

- **Hash:** representação usada para conferir a senha; não é a senha em texto puro. A senha não fica em logs, respostas, sessão ou localStorage.
- **Sessão:** registro no servidor com o par ID/tipo ativo e a lista de pares já autenticados, sem hashes. O cookie guarda apenas um identificador assinado.
- **Middleware:** função executada antes da rota/arquivo. Aqui ela impede que alguém abra uma página privada sem login.
- **CSRF:** token obtido da própria aplicação e enviado num cabeçalho; impede que outro site mande uma operação usando o cookie da pessoa.
- **Transação:** o cadastro é confirmado inteiro ou desfeito. Uma trava MySQL serializa a verificação de e-mail nos dois tipos de conta. Cadastros feitos fora desta aplicação devem respeitar essa regra também.

## Rotas

| Método/rota | Resultado |
| --- | --- |
| GET /auth/csrf | Token de proteção vinculado à sessão. |
| POST /auth/cadastro | 201: conta gravada; 400: campos inválidos; 409: e-mail/empresa duplicados. |
| POST /auth/login | 200: sessão salva; 401: credenciais incorretas. |
| GET /auth/eu | Conta ativa e lista das contas autenticadas na sessão, sem hashes; 401 sem sessão válida. |
| POST /auth/alternar | Ativa um par id/tipo já autenticado na sessão; 403 se indisponível. |
| POST /auth/logout | Sessão inteira destruída (todas as contas) e cookie removido. |

Também podem ocorrer 403 (proteção CSRF/origem), 413 (JSON acima de 4 KB), 415 (formato diferente de JSON), 429 (limite de tentativas) e 503 (serviço/banco indisponível).

## Tempo e limites

- Sessão: 30 minutos de inatividade, renovados nas requisições, com máximo absoluto de 8 horas. A expiração é conferida pelo servidor na próxima requisição, não por um cronômetro visual.
- Cookie: HttpOnly, SameSite=Lax, Path=/; Secure quando NODE_ENV=production.
- Login: até 10 tentativas sem sucesso por IP em 15 minutos; cadastro: 5 pedidos por IP em 15 minutos.
- Os limites ficam na memória de um processo. Para múltiplas instâncias, configurar um armazenamento compartilhado do limitador antes de escalar.
- Senha de cadastro: mínimo de 8 caracteres e máximo de 72 bytes. Acentos podem ocupar mais de um byte.

## Banco e permissões

Pessoal guarda nome, e-mail e hash. Corporativo guarda o nome do responsável em nome_corp, e-mail, hash, cargo e empresa. O papel criado é sempre user; enviar ROLE=admin no pedido não concede privilégios. Cargo profissional não equivale a permissão de administrador.

Foi acrescentada somente a tabela dataseeker_sessions. O driver a cria se ela não existir; há uma cópia do SQL em database/auth-sessoes.sql para provisionamento. Não executamos o database.sql antigo nem recriamos tabelas/contas existentes. A sessão identifica a conta, mas não define pertencimento a empresas/equipes de terceiros.

## Rodar e testar

Na pasta Dataseeker, com Node 22.9+ e XAMPP/MySQL iniciado:

    npm ci
    npm start

Abra http://localhost:3000. Use esse endereço, conforme APP_ORIGIN no .env. Para outro domínio/porta, ajuste APP_ORIGIN antes de iniciar. O .env contém um segredo aleatório de sessão e a configuração local já confirmada; não deve ser enviado ao Git.

    npm test
    npm run test:login:mysql

O primeiro comando usa banco simulado. O segundo usa MySQL real, cria contas com e-mails aleatórios example.invalid e remove somente essas contas ao terminar; pode avançar a numeração AUTO_INCREMENT. Sessões anônimas de pré-login expiram automaticamente. Não use esse teste em produção.

Teste manual: cadastrar → conferir aviso no Login → entrar → recarregar Dashboard → abrir Perfil → Sair → tentar a URL privada novamente. Deve voltar ao Login. A navegação direta nos caminhos antigos também exige sessão. Abrir HTML por file:// não representa o controle de acesso do servidor.

## Verificações registradas na entrega de 27/10/2026

Cadastro pessoal/corporativo, hash, duplicidade entre tipos, cadastro concorrente, papel user, CSRF/origem externa, login errado/correto, troca do ID da sessão, acesso à própria conta, persistência em outra instância, expiração, logout, limite de tentativas e caminhos privados diretos. Fluxo pessoal e logout também conferidos no navegador. Contas temporárias removidas; naquela ocasião não havia contas permanentes. A quantidade atual não foi consultada nesta revisão.

## Limites que não são funcionalidades de Login

Dashboards, Metas, Equipe e editor de relatórios ainda têm dados e ações ilustrativos conforme seus guias. Não foram criadas APIs de dados para esses módulos. A identificação do cabeçalho/Perfil vem da conta real; a edição local simulada do Perfil foi desativada para não sugerir gravação real.

O demo que pulava o Login foi removido. Os antigos controles de aceite de Termos/Privacidade, cujos documentos não existem, foram retirados do cadastro: não se registra um aceite fictício. Os textos jurídicos precisam ser definidos antes de publicação. Recuperação de senha, confirmação de e-mail, convites e perfis administrativos não fazem parte deste fluxo concluído.

## Antes de publicar fora do ambiente local

Configurar HTTPS, NODE_ENV=production, APP_ORIGIN=https://seu-dominio, usuário MySQL restrito com senha forte e segredo de sessão privado. Ativar TRUST_PROXY=1 somente com um proxy controlado. O servidor escuta em 127.0.0.1, adequado a um proxy reverso local. Cabeçalhos Helmet estão ativos; CSP permanece desativada por causa dos scripts inline existentes da Home, que devem ser extraídos antes de endurecer essa política. Validar a configuração do ambiente de hospedagem; esta entrega não publica o site.

Fontes técnicas: [Express Session](https://expressjs.com/en/resources/middleware/session/), [armazenamento MySQL](https://www.npmjs.com/package/express-mysql-session), [limite de tentativas](https://github.com/express-rate-limit/express-rate-limit).

## Menu de contas — estado atual conferido em 04/11/2026

O menu permite adicionar outra conta pelo Login e alternar entre contas já autenticadas. O login comum também preserva as contas e o início da sessão anterior válida, regenerando o identificador. Alternar não reinicia o limite absoluto de 8 horas. `/auth/eu` retorna `{ conta, contas }`: a identidade ativa e a lista autenticada, sem hashes. `/auth/alternar` exige JSON, CSRF e sessão válida; o par id/tipo deve pertencer à lista e existir no banco. Sair revoga toda a sessão, não apenas a conta ativa.

Essa revisão conferiu o código e a documentação, sem repetir os testes de 27/10 nem consultar dados reais. [Registro de atualizações](../../../docs/ATUALIZACOES.md).
