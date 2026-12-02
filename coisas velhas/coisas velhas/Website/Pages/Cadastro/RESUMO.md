# Cadastro — resumo e continuidade

## O que foi desenvolvido

- Escolha de perfil, cadastro corporativo e cadastro pessoal em HTML/CSS.
- Identidade consistente com a Home: fonte Inter, destaque roxo, cabeçalho simplificado e slogan abaixo da marca no rodapé.
- Seleção de perfil com HTML/CSS; cada opção leva à página correspondente ao clicar em Continuar.
- Cadastro pessoal com nome, e-mail, senha e confirmação. Cadastro corporativo com empresa, e-mail, responsável, cargo, senha e confirmação.
- Acesso temporário ao Dashboard nos dois cadastros, por `app/cadastro-demo.js`.
- Tags organizadas em linhas separadas, com indentação de dois espaços.

## Arquivos e pontos importantes

| Arquivo | Responsabilidade |
| --- | --- |
| `app/index.html` | Escolha entre Pessoal e Corporativo. |
| `app/pessoal.html` | Interface do cadastro individual. |
| `app/corporativo.html` | Interface do cadastro da empresa e responsável. |
| `app/cadastro-demo.js` | Habilita o botão demo e redireciona ao Dashboard. |
| `style/style.css` | Estilo compartilhado das três telas. |
| `INTEGRACAO.md` | Orientações para substituir a demonstração pelo cadastro real. |

**O demo não cria conta nem autentica.** Não é preciso preencher campos ou aceitar termos para acessá-lo. O script não lê, envia ou salva os dados dos campos. A senha não é persistida. O Dashboard permanece acessível diretamente.

`cadastrarConta()` simula a etapa anterior ao acesso; `abrirDashboard()` faz o redirecionamento. Essa separação permite substituir a simulação pela chamada real no futuro. Não há validação de cadastro, backend ou integração com banco de dados implementados.

Os controles de mostrar senha e os documentos de Termos/Privacidade continuam desativados. O cadastro corporativo é destinado ao responsável pela empresa; a entrada de funcionários por convite é uma regra prevista, ainda não implementada.

## Continuidade

1. Definir com a equipe os contratos da API, campos obrigatórios e regras dos dois tipos de conta.
2. Implementar validação e mensagens de erro; a tela de Login já existe em `../Login/app/index.html`, com interações e demo. Sua autenticação ainda está pendente.
3. Substituir a simulação pela API e redirecionar apenas após cadastro e sessão confirmados pelo servidor.
4. Remover o rótulo demo quando a integração real estiver concluída; não usar a simulação como fallback de erro.
5. Implementar os controles restantes e verificar o fluxo completo até o Dashboard.

Manter HTML, CSS e JavaScript, sem EJS. Consultar [INTEGRACAO.md](INTEGRACAO.md) para os detalhes de sessão e autorização.
