# Cadastro — localização e estudo

Conferência organizacional de 23/11/2026; sem alteração funcional.

Tela: [cadastro.html](cadastro.html). `/cadastro` abre a escolha do tipo. `pessoal.html` e `corporativo.html` são dois formulários distintos. Usam `../components/auth-api.js` e `../components/cadastro.js`: formulário → POST /auth/cadastro → routes/auth.js → controllers/auth.js → infra/contas.js. O servidor valida, grava hash da senha e força papel user; sucesso leva ao Login. Não cria equipe nem autentica automaticamente. As versões de Website/Pages/Cadastro são entradas paralelas ainda publicadas; não são outro banco. O arquivo cadastro-demo.js remanescente não é o script do cadastro real.

O histórico detalhado permanece em [Cadastro/RESUMO](../../../Website/Pages/Cadastro/RESUMO.md). Consulte o [mapa do projeto](../../../docs/ORGANIZACAO.md) para distinguir a entrada atual das cópias paralelas. Nenhuma conversão para EJS foi realizada nesta organização.
