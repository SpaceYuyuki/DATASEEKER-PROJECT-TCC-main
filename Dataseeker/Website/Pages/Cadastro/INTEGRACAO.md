# Integração do cadastro

Integração real concluída: cadastro.js → auth-api.js → POST /auth/cadastro → controller → DAO → MySQL. A senha é salva como hash bcrypt; não usar o antigo cadastro-demo.js, que agora apenas encaminha à escolha de cadastro.

O cadastro não cria sessão automaticamente; a pessoa entra pelo Login após a confirmação. Ver [guia vigente](../Login/ETAPA-3.md) para validações, arquivos, banco, testes e limites de publicação.
