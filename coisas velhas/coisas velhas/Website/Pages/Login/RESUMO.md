# Login — resumo e continuidade

## Pronto

- Tela em `app/index.html` com somente Login e Senha, labels e preenchimento automático apropriado.
- Mesma fonte Inter, cores, banner de servidores, cabeçalho e rodapé dos cadastros; slogan abaixo da marca.
- Base CSS e imagens reutilizadas diretamente de `Cadastro`; ajustes de layout em `Login/style/style.css`. Manter as pastas irmãs na publicação.
- Mostrar/ocultar senha com estado acessível; campos obrigatórios pela validação nativa do navegador.
- Entrar exibe uma mensagem informando que o login ainda não está disponível, sem redirecionar ou alegar autenticação.
- Acesso independente `Acessar Dashboard (demo)`, sem preenchimento dos campos, inclusive sem JavaScript.
- Home → Entrar → Login; links para cadastro e retorno à Home pela marca.

## Provisório

`app/login.js` controla apenas interações. Não lê valores de credenciais, não envia dados, não cria sessão e não usa armazenamento local. Os inputs não têm `name` nesta etapa para não serializar credenciais em um envio nativo acidental. Entrar e mostrar senha começam desativados e são habilitados após os listeners.

O Dashboard continua acessível diretamente. O demo é navegação pública, não autenticação.

## Pendente

1. Definir se o identificador de login será e-mail ou nome de usuário; por enquanto é texto livre, sem impor uma regra ainda não aprovada.
2. Integrar autenticação com servidor, tratamento de erros, carregamento, sessão e autorização.
3. Redirecionar o login somente após confirmação do servidor e retirar o acesso demo quando adequado.

Sem EJS, backend, recuperação de senha, redes sociais ou campos adicionais nesta etapa.

## Verificação

Conferido no navegador em 1440 px e 390 px: composição, campos, limites do cartão e rodapé. Testados obrigatoriedade dos campos, mostrar/ocultar senha, mensagem ao clicar em Entrar com dados fictícios, acesso demo com campos vazios e navegação Dashboard → Home → Entrar → Login. JavaScript passou na verificação de sintaxe do Node.
