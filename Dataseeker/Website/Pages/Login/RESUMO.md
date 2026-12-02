# Login — estado atual

Revisado em 04/11/2026. Caminhos de código abaixo partem de Dataseeker.

`/login` abre `Website/Pages/Login/app/index.html`. E-mail e senha são enviados por `login.js` e `auth-api.js` ao controller; o DAO consulta MySQL, bcrypt compara a senha e o servidor regenera o ID da sessão antes de abrir o Dashboard.

Cadastro, sessão persistente, expiração, proteção de HTMLs internos, CSRF, limites de requisições e logout estão implementados. O menu permite adicionar e alternar contas já autenticadas na sessão. Login comum também preserva as contas da sessão válida. Sair encerra todas elas; não é uma saída individual.

O cabeçalho e o Perfil exibem a conta ativa, incluindo sua inicial. Isso não concede autorização de equipe/projeto. Recuperação de senha, confirmação de e-mail, convites e administração continuam pendentes; dados dos módulos internos continuam ilustrativos.

Comece por [ROTEIRO-ESTUDO.md](ROTEIRO-ESTUDO.md), depois [ETAPA-3.md](ETAPA-3.md) e [banco](../../../database/RESUMO.md). ETAPA-1 e ETAPA-2 são histórico de aprendizado. Os testes registrados em 27/10 não foram reexecutados nesta revisão documental.

## Registros e continuidade

[Atualizações e histórico](../../../docs/ATUALIZACOES.md) · [Roteiro geral](../CONTINUIDADE.md). Esta revisão conferiu documentação e código; não repetiu os testes funcionais das entregas anteriores.
