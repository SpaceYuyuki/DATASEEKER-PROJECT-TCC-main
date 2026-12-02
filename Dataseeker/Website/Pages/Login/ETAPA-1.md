> Histórico de aprendizado. O fluxo vigente, com cadastro e sessão reais, está em [ETAPA-3.md](ETAPA-3.md). As limitações antigas de ausência de sessão/demo abaixo estão superadas.

> Registro didático da primeira etapa. Estado atual em [ETAPA-2.md](ETAPA-2.md): já há consulta ao banco e comparação de hash; a resposta 501 e o temporizador manual abaixo foram substituídos.

# Login — etapa 1: do formulário até a rota

## Objetivo e limite

Aprender como o navegador conversa com o Express. Esta etapa envia os campos ao servidor, valida o formato e mostra a resposta. Não consulta banco, compara senhas, cria contas, cookies ou sessões. Nenhuma combinação libera acesso. Use apenas dados fictícios para estudar.

## Ordem de leitura

1. `app.js`, na raiz: inicia o servidor na porta 3000 usando `Config/express.js`.
2. `Config/express.js`: configuração existente; `express-load` carrega os arquivos de `app/routes`. Não foi necessário mudar essa configuração.
3. `app/routes/pages.js`: o GET `/login` já encaminha para o HTML existente em `Website/Pages/Login/app/index.html`.
4. `Website/Pages/Login/app/login.js`: ouve submit, impede a navegação padrão e usa fetch para enviar JSON a `/auth/login`.
5. `app/routes/auth.js`: registra o POST e usa `express.json()` para transformar o JSON em `req.body` antes de chamar o controller.
6. `app/controllers/auth.js`: valida tipo e presença dos campos e devolve status HTTP e mensagem JSON.
7. Volte ao `login.js`: ele mostra a mensagem e restaura o botão dentro de `finally`, inclusive se houver falha.

Fluxo: formulário → fetch → rota → parser JSON → controller → resposta JSON → mensagem na tela.

## O que cada parte significa

- GET pede uma página; POST envia dados para processamento. Por isso `/login` e `/auth/login` têm responsabilidades distintas.
- `req` contém o pedido recebido; `req.body` contém os campos enviados.
- `res.status(...).json(...)` define o resultado HTTP e envia um objeto de resposta.
- `return` encerra o controller após responder, evitando continuar processando um pedido inválido.
- A validação no navegador melhora a interação. A validação no servidor também é necessária, pois alguém pode chamar a API sem usar a tela.
- `await` espera a resposta sem bloquear a interface. `try/catch/finally` trata a resposta, captura falhas e restaura o estado do botão.
- `fetch` não lança erro automaticamente por status 400 ou 501; por isso verificamos `resposta.ok`.
- `enviando` impede pedidos repetidos. `AbortController` cancela a espera após dez segundos.
- O login recebe `trim()` para desconsiderar espaços nas extremidades. A senha é enviada exatamente como foi digitada.

## Contrato da primeira rota

POST `/auth/login`, cabeçalho `Content-Type: application/json`, corpo de exemplo:

```json
{
  "login": "usuario-demo",
  "senha": "senha-ficticia"
}
```

| Status | Significado nesta etapa |
| --- | --- |
| 400 | JSON inválido, campos ausentes ou tipos incorretos. |
| 413 | Corpo maior que o limite de 4 KB. |
| 415 | Envio não está em JSON. |
| 501 | Pedido válido, mas autenticação ainda não implementada. Não significa senha correta. |

As respostas contêm `mensagem`. O servidor não devolve nem registra os valores recebidos. Não há localStorage. O link demo continua público e separado do envio.

## Como executar e estudar

No terminal, dentro de `Dataseeker`:

```powershell
npm ci
npm start
```

Abra http://localhost:3000/login. O HTML aberto como arquivo continua sendo uma prévia; para conversar com o backend, use o servidor. O JavaScript explica isso se detectar `file:`.

1. Abra as ferramentas do navegador e a aba Rede/Network.
2. Digite valores fictícios e clique em Entrar.
3. Localize POST `/auth/login`: observe o JSON enviado, o status 501 e a mensagem de resposta. A mensagem deve aparecer na tela sem sair do Login.
4. Pare o servidor e tente novamente: confira a mensagem de falha e a reativação do botão.
5. Teste mostrar/ocultar senha, cadastro e o acesso demo independente.

Em outro terminal na mesma pasta, execute `npm run test:login`. O teste usa uma porta temporária e verifica a página, a validação, JSON malformado, tipo de conteúdo, tamanho, ausência de sessão e resposta provisória. O comando `npm test` anterior não estava configurado; esta etapa acrescenta um comando específico sem ampliar o trabalho para testes antigos de outras telas.

Exercício: altere somente a mensagem do status 501 no controller, reinicie o servidor e observe a alteração na tela. Depois explique por que o navegador não precisa conhecer a senha guardada no banco.

## Próximas etapas, ainda pendentes

2. Definir e-mail/usuário, conferir o cadastro e o banco, implementar a consulta da conta e a comparação de hash.
3. Criar sessão, logout e proteção das rotas/dados, incluindo expiração e permissões.
4. Revisar proteção contra tentativas repetidas, CSRF quando houver cookies, HTTPS e configuração de produção; testar o fluxo completo antes de remover o demo.

Não acrescentar uma conta fixa nem tratar 501 como sucesso para antecipar essas etapas.
