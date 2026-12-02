# Acesso provisório ao Dashboard

Fluxo: Home → Começar agora → escolha de perfil → cadastro pessoal/corporativo → Acessar Dashboard (demo).

O botão é habilitado por `app/cadastro-demo.js`. Não é necessário preencher os campos, aceitar termos ou usar uma senha. Nenhum dado do formulário é lido, enviado ou salvo. Não existe conta, sessão ou autenticação real; o Dashboard continua acessível diretamente.

## Quando integrar a autenticação

1. Substituir `cadastrarConta()` por uma chamada à API de cadastro; adicionar validação e envio do formulário nessa etapa.
2. Chamar `abrirDashboard()` apenas após confirmação do servidor e criação da sessão. Exibir falhas no formulário, sem redirecionar em caso de erro.
3. Remover a identificação “demo” e renomear o arquivo conforme a integração definitiva. Não manter a simulação como fallback em caso de falha da API.
4. Verificar sessão/permissões no servidor para os dados protegidos. O redirecionamento do navegador não protege rotas.
5. Substituir o usuário ilustrativo do Dashboard pelos dados da sessão. Não salvar senhas no armazenamento do navegador.

Tudo permanece em HTML, CSS e JavaScript, sem EJS ou outro mecanismo de templates.
