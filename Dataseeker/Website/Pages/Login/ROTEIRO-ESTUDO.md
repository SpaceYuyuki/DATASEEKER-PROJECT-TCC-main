# Roteiro de estudo — autenticação

Este é o ponto de entrada para estudar o código atual. ETAPA-1 e ETAPA-2 são histórico; ETAPA-3 descreve o funcionamento completo. Não comece por node_modules ou package-lock.json: são dependências e registros automáticos.

## 1. Entenda o caminho do Login

```text
Login/app/index.html — campos e botão
  → Login/app/login.js — quais dados enviar e para qual URL
  → app/views/components/auth-api.js
      prepararFormularioAuth — validação visual, botão e mensagem
      enviarAuth — token CSRF e requisição HTTP
  → POST /auth/login em app/routes/auth.js
  → login em app/controllers/auth.js
  → buscarPorEmail em app/infra/contas.js
  → MySQL através de Config/banco.js
  ← conta encontrada e hash
  → comparação da senha e gravação da sessão
  ← resposta com destino /dashboard
  → navegador abre o Dashboard
```

Todos os caminhos acima partem de Dataseeker, exceto os abreviados Login/app, que ficam em Website/Pages.

Leia primeiro index.html e login.js. Depois, em auth-api.js, leia prepararFormularioAuth e enviarAuth. Só então siga para rota, controller e DAO. Pergunte a cada arquivo: **o que ele recebe e o que entrega?**

## 2. Entenda o que foi compartilhado

Login e Cadastro repetiam mostrar senha, bloquear o botão, enviar, mostrar erro e restaurar o botão. Agora usam prepararFormularioAuth. Ela recebe:

| Opção | Significado |
| --- | --- |
| seletor | Qual formulário da página será usado. |
| url | Rota que receberá o pedido. |
| carregando | Texto temporário do botão. |
| dados | Função chamada no envio para ler os campos atuais. |
| validar | Regra adicional; retorna mensagem de erro ou texto vazio. No Login é opcional. |

Os formulários possuem um botão submit, uma região role=status e botões .reveal. O script compartilhado usa esses elementos. auth-api.js precisa carregar antes de login.js/cadastro.js, como já está nos HTMLs.

Isso é reutilização, não uma nova camada de autenticação. As decisões de segurança continuam no servidor.

## 3. Siga o Cadastro

Abra app/views/components/cadastro.js. A regra específica compara senha e confirmação. Depois acompanhe POST /auth/cadastro → cadastrar no controller → criar no DAO.

Observe três pontos: o hash é gerado antes da gravação; o papel criado é sempre user; a transação e a trava impedem cadastros concorrentes com o mesmo e-mail entre os dois tipos de conta. O navegador não decide permissões.

## 4. Entenda por que a pessoa continua conectada

Leia Config/sessao.js e exigirConta em app/middlewares/autenticacao.js. O navegador envia o cookie, o servidor recupera a sessão e consulta a própria conta. Depois leia GET /auth/eu, sessao.js, POST /auth/alternar e POST /auth/logout. A sessão mantém conta ativa e lista de contas já autenticadas. Alternar valida o par id/tipo nessa lista; Sair remove toda a sessão do servidor, incluindo as contas adicionadas.

Config/express.js conecta essas peças e protege os arquivos antes de servi-los. Estude-o por último, quando as funções já forem familiares.

## 5. Confira na prática

1. Execute npm start e abra http://localhost:3000/login.
2. Na aba Rede/Network do navegador, observe GET /auth/csrf e POST /auth/login. Use apenas dados de teste e não publique capturas com senha/cookie/token.
3. Compare a resposta com o ramo correspondente no controller. Veja por que erro não abre o Dashboard.
4. Com sua conta de teste, entre, recarregue, saia e tente abrir a URL privada. Deve voltar ao Login.
5. Execute npm test para os testes com banco simulado. Leia tests/login.test.cjs depois de entender o fluxo, não antes.

O teste npm run test:login:mysql cria/remove contas temporárias na base configurada; consulte ETAPA-3 antes de executá-lo. Esta revisão não precisou alterar nem testar novamente o banco real.

## Resultado da revisão de 27/10/2026

auth-api.js + cadastro.js + login.js: 96 → 79 linhas físicas, incluindo comentários e linhas vazias (17 linhas a menos, aproximadamente 18%). A função de arquivos estáticos também passou a ser criada uma vez, em vez de a cada pedido de recurso.

Não retiramos validações, CSRF, hash, expiração, trava de cadastro ou testes para reduzir números. Não compactamos HTML/CSS nem removemos cópias de telas que ainda têm caminhos de acesso. O ganho principal é estudar a interação comum uma vez e reconhecer o que muda em cada formulário.

Verificação: npm test passou; a interação compartilhada foi exercitada separadamente com DOM simulado para envio, validação nativa, confirmação, bloqueio de duplicidade, sucesso, erro, timeout, recuperação do botão e mostrar/ocultar senha nos dois formulários. Nenhuma conta foi criada nesta revisão.

## Complemento de 04/11/2026

Leia também o [guia do banco](../../../database/RESUMO.md) para entender colunas, chave id/tipo, restrições e sessões. Adicionar outra conta preserva as contas autenticadas da sessão válida; login regenera o ID, mas preserva o início do prazo absoluto. O menu de contas e Contato são descritos no [roteiro geral](../CONTINUIDADE.md). As verificações e contagens de linhas de 27/10 acima são registros históricos, não testes repetidos em 04/11.
