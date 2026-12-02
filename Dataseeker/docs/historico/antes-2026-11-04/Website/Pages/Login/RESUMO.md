# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/Login/RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
# Login — estado atual

Comece pelo [ROTEIRO-ESTUDO.md](ROTEIRO-ESTUDO.md): ordem de leitura e fluxo do formulário ao banco. Revisão de 27/10/2026: interação comum de Login/Cadastro reunida em prepararFormularioAuth, no auth-api.js. Os três scripts passaram de 96 para 79 linhas, sem mudanças nas regras de autenticação.

## Concluído em 27/10/2026

Cadastro pessoal/corporativo grava no MySQL com hash bcrypt. Login cria sessão persistente, abre Dashboard e exibe a identidade real. Logout revoga a sessão. Expiração por inatividade e limite absoluto, CSRF, limitação de tentativas, validação e tratamento de falhas implementados. Caminhos privados, inclusive os antigos, exigem login. Demo de acesso removido.

Guia atual: [ETAPA-3.md](ETAPA-3.md). Etapas 1 e 2 são histórico de aprendizado. Tags empilhadas, fonte, cores, cabeçalho e rodapé preservados; botão Sair integrado às telas internas.

## Verificado

Testes automatizados com banco simulado e MySQL real; cadastro concorrente, login, sessão persistente, expiração, CSRF, logout, limites e URLs privadas. Fluxo pessoal completo conferido no navegador. Contas de teste removidas.

## Fora deste escopo

Módulos de dashboards/equipes/metas continuam ilustrativos; edição de Perfil não grava dados e foi desativada. Recuperação de senha, verificação de e-mail, convites e regras administrativas ainda não implementados. Produção requer configuração de hospedagem/HTTPS e documentos jurídicos, conforme o guia.

## Menu de contas da sessão

O botão de conta no cabeçalho interno lista nome, e-mail e permissão. Adicionar uma conta abre o Login e preserva as contas já autenticadas. Selecionar outra conta abre seu Dashboard. Sair encerra a sessão de todas as contas.

O login comum e o login pelo menu preservam as contas já autenticadas na sessão vigente. A inicial do cabeçalho e a do Perfil vêm do nome da conta ativa. Após atualizar o backend, reinicie o processo Node para carregar esta correção.
````
