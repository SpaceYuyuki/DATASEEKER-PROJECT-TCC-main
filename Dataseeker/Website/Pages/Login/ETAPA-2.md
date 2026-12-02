> Histórico de aprendizado. O fluxo vigente, com cadastro e sessão reais, está em [ETAPA-3.md](ETAPA-3.md). As limitações antigas de ausência de sessão/demo abaixo estão superadas.

# Etapa 2 — verificar a conta

## O que mudou

O Login agora usa e-mail e senha. O servidor busca o e-mail nas tabelas Pessoal e Corporativo e compara a senha digitada com o hash salvo. Ainda não cria sessão nem libera áreas privadas.

## Leia nesta ordem

| Arquivo (a partir de Dataseeker) | Papel |
| --- | --- |
| `Website/Pages/Login/app/login.js` | Envia e-mail/senha e mostra a mensagem recebida. |
| `app/routes/auth.js` | Recebe POST `/auth/login` e transforma o JSON em `req.body`. |
| `app/controllers/auth.js` | Valida campos, pede a conta e compara a senha com bcrypt. |
| `app/infra/contas.js` | Consulta as duas tabelas usando o e-mail como parâmetro. É o DAO, a parte que acessa os dados. |
| `Config/banco.js` | Abre e reutiliza conexões MySQL usando a configuração local. |

Fluxo: **tela → rota → controller → DAO → banco → comparação da senha → mensagem**.

O hash é uma representação da senha para verificação. `bcrypt.compare` verifica a senha sem recuperar o texto original. O futuro cadastro deverá salvar `await bcrypt.hash(senha, 12)`, nunca a senha em texto puro. Bcrypt aceita até 72 bytes; caracteres acentuados podem ocupar mais de um byte.

Os `?` do SQL recebem parâmetros separadamente: não montamos SQL concatenando o que a pessoa digitou. Se houver mais de uma conta com o mesmo e-mail, o acesso é recusado para não escolher a conta errada. A unicidade entre os dois tipos de cadastro precisará ser garantida na etapa de cadastro.

## O que foi simplificado

- O botão desativado já impede envios repetidos; removida a variável duplicada `enviando`.
- `AbortSignal.timeout` substitui o temporizador manual; requer navegador moderno.
- Sucesso e erro da API usam a mesma propriedade `mensagem`.
- Mantidos validação no servidor, limite do JSON, tratamento de falhas e comparação por hash: são necessários, não enfeites.

## Executar

Na pasta Dataseeker, use Node 22.9+ e execute `npm ci` e `npm start`. Abra http://localhost:3000/login.

O `.env` local foi configurado para o XAMPP informado: 127.0.0.1:3306, usuário root sem senha, base cadastros_DS. Ele é ignorado pelo Git. `.env.example` serve como modelo para outro computador. Essa configuração é apenas local, não de produção.

| Resposta | O que significa |
| --- | --- |
| 200 | E-mail/senha conferem. Ainda não há sessão nem redirecionamento. |
| 401 | Conta ausente, senha incorreta ou e-mail ambíguo. |
| 400 / 413 / 415 | Campos, tamanho ou formato do pedido inválidos. |
| 503 | Não foi possível consultar/verificar agora, por exemplo banco desligado. |

## Testar e entender

- `npm run test:login`: casos automatizados com banco simulado e hashes reais.
- `npm run test:login:mysql`: usa o banco configurado, insere contas temporárias numa transação InnoDB e desfaz tudo ao terminar. A numeração AUTO_INCREMENT pode avançar, mas as contas não permanecem.
- Com a base vazia, digitar credenciais na tela deve retornar 401. Isso é esperado, não é defeito.
- Para estudar sucesso sem cadastrar uma conta permanente, leia o teste MySQL: ele insere um hash, chama a mesma rota e confere 200.

## Limites desta entrega

O cadastro visual ainda não grava contas. Nenhuma conta permanente foi criada, nenhuma tabela foi alterada e o arquivo database.sql antigo não foi executado. Sessão, logout, proteção das rotas, limitação de tentativas e configuração de produção ficam para a etapa 3. O Dashboard demo continua público.

Referências técnicas: [MySQL2](https://sidorares.github.io/node-mysql2/docs/examples/connections/create-pool) e [bcryptjs](https://www.npmjs.com/package/bcryptjs).
