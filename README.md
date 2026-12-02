# DATASEEKER-PROJECT-TCC
TCC feito por Kaique Lopes Martins E Lorenzo Alves Marques. Foco do projeto é oferecr um website que facilite a visualização de grandes volumes simultanêos de dados, juntamente com ferramentas de IAs para auxiliar nas análises e tomadas de decisões, integrando ferramentas como por exemplo o Power BI.

METODOLOGIA DO DESENVOLVIMENTO DO CODIGO:

Cumprir uma parte da rota traçada definida pelo chat (LEMBRAR SE DO PROJETO COMPARTILHADO NO CHAT, NOS QUAIS ESTÃO DESCRITOS OS PASSO A PASSO DO CODIGO)

Quando terminar iniciar novo chat dentro do projeto para a proxima parte, estabelecendo um resumo pra contexto das ultimas coisas realizadas no projeto

Commitar e dar Push depois de realizar alterações no codigo, e sempre dar uma atualizada no grupo do que foi feito (colocar descrições no commit tambem ajuda)

INFORMAÇÕES SOBRE OS COMMITS: 

Passo a passo — Git pelo VS Code do zero até o primeiro Push
1. Instalar o Git

Instale o Git normalmente no computador.

Depois, abra o VS Code.

O Git continua sendo o sistema responsável pelo versionamento. O VS Code apenas oferece uma interface visual para usá-lo.

2. Configurar seu usuário do Git

Essa parte será feita uma única vez pelo terminal.

No VS Code:

Terminal → New Terminal

Configure seu nome:

git config --global user.name "Seu Nome"

Exemplo para o Lorenzo inútil:

git config --global user.name "Lorenzo"

Depois configure o e-mail:

git config --global user.email "seuemail@gmail.com"

De preferência, utilize um e-mail associado à sua conta do GitHub.

Cada integrante faz isso no próprio computador.

Eu configuro o meu usuário no meu PC.

Lorenzo inútil configura o usuário dele no PC dele.

3. Conferir a configuração

Ainda no terminal:

git config --global --list

Deve aparecer algo parecido com:

user.name=Lorenzo
user.email=lorenzo@gmail.com

Depois disso, vocês praticamente não precisarão mais do terminal para o fluxo básico.

4. Clonar o repositório

No GitHub:

Repositório → Code → HTTPS → copiar link

Depois, no VS Code:

Ctrl + Shift + P

Pesquise:

Git: Clone

Cole o endereço do repositório.

Escolha onde deseja armazenar o projeto.

Por exemplo:

C:\Projetos\TCC

O local fica a critério de vocês.

5. Entender o Source Control do VS Code

Na barra lateral esquerda do VS Code existe o ícone:

Source Control / Controle do Código-Fonte

O símbolo normalmente parece uma ramificação.

É nessa área que vocês poderão:

visualizar arquivos alterados;
preparar alterações;
fazer Commit;
fazer Pull;
fazer Push;
acompanhar o Git.
6. Antes de começar: fazer PULL

Sempre que forem começar a trabalhar, primeiro verifiquem se existem alterações feitas pelo outro integrante.

No VS Code:

Source Control → ... → Pull

Em algumas versões pode aparecer:

Pull, Push → Pull

O que é Pull?

Pull = trazer para seu computador as alterações que estão no GitHub.

Exemplo:

Lorenzo fez alterações
        ↓
      PUSH
        ↓
     GitHub
        ↓
      PULL
        ↓
    Seu PC

Assim você começa a trabalhar com a versão mais recente.

7. Trabalhar normalmente

Agora vocês podem programar normalmente.

Por exemplo:

frontend/
backend/
docs/
README.md

Quando você modificar um arquivo, o VS Code automaticamente mostrará esse arquivo em:

Source Control → Changes

Isso significa:

"Este arquivo foi alterado desde o último Commit."

8. Preparar as alterações — STAGE

Antes de fazer um Commit, vocês escolhem quais alterações entrarão nele.

Em:

Source Control → Changes

Passe o mouse sobre um arquivo e clique no:

+

Isso é chamado de:

Stage Changes

O arquivo sairá de:

Changes

e irá para:

Staged Changes
O que significa?

Você está dizendo:

"Quero incluir esta alteração no próximo Commit."

Se quiser incluir todas as alterações, você pode usar o + ao lado de Changes.

9. Fazer o COMMIT

Depois de preparar as alterações, existe uma caixa de mensagem na parte superior do Source Control.

Escreva, por exemplo:

Criei a estrutura inicial do projeto

Depois clique em:

Commit

O que significa Commit?

Commit é um checkpoint do projeto.

Por exemplo:

Commit 1 — Estrutura inicial
     ↓
Commit 2 — Tela de login
     ↓
Commit 3 — Cadastro
     ↓
Commit 4 — Correção do login

Um Commit novo não apaga o anterior.

O Git mantém o histórico.

10. Fazer PUSH

O Commit ainda está inicialmente no seu computador.

Agora precisamos enviá-lo para o GitHub.

Depois do Commit, o VS Code poderá mostrar algo como:

Sync Changes

ou você pode acessar:

Source Control → ... → Push

O que significa Push?

Push = enviar seus commits para o GitHub.

Fluxo:

Seu PC
   │
 Commit
   ↓
Versão salva localmente
   │
  Push
   ↓
 GitHub

Depois do Push, seu colega poderá receber essas alterações fazendo um Pull.

11. E o botão "Sync Changes"?

O VS Code também possui a opção:

Sync Changes

Ela pode sincronizar alterações entre seu repositório local e o remoto, fazendo as operações necessárias de entrada/saída.

No começo, porém, recomendo que vocês entendam separadamente:

Pull → Commit → Push

Assim fica muito mais claro o que está acontecendo.

12. Fluxo diário de vocês
Quando começar a trabalhar

Abra o projeto.

Vá em:

Source Control → ... → Pull

Isso atualiza seu projeto.

Trabalhe normalmente

Crie, edite e exclua os arquivos necessários.

O VS Code mostrará tudo em:

Source Control → Changes

Quando terminar uma parte
1. Stage

Em Changes, clique no:

+

2. Commit

Escreva uma mensagem:

Criei página de cadastro

Clique:

Commit

3. Push

Vá em:

... → Push

Pronto. As alterações estão no GitHub.

13. Exemplo com o Lorenzo inútil

Lorenzo inútil abre o VS Code.

Primeiro:

Source Control → ... → Pull

Ele recebe a versão mais recente.

Depois:

Cria a tela de cadastro.

O arquivo aparece em:

Changes
Ele clica no +:
Changes
    ↓
Staged Changes
Escreve:
Criei a tela de cadastro

E clica em:

Commit

Finalmente:

... → Push

Agora a alteração está no GitHub.

Quando você for trabalhar:

Pull

E recebe o código dele.

14. O que cada coisa significa
Ação	Significado
Changes	Arquivos que foram modificados
Stage (+)	Escolher alterações para o próximo Commit
Commit	Registrar uma nova versão local
Push	Enviar seus commits para o GitHub
Pull	Receber as atualizações do GitHub
Sync Changes	Sincronizar alterações locais e remotas
15. O que vocês realmente precisam decorar
Antes de trabalhar:

PULL

"Tem alguma coisa nova no GitHub? Traga para mim."

Depois de alterar:

STAGE

"Quero incluir essas alterações."

Depois:

COMMIT

"Registre essa versão."

Finalmente:

PUSH

"Envie meus commits para o GitHub."

Portanto, o fluxo mental é:

PULL
  ↓
TRABALHAR
  ↓
STAGE
  ↓
COMMIT
  ↓
PUSH
16. Por enquanto, parem aqui

Vocês ainda não precisam aprender profundamente:

Branches
Merge
Pull Requests
Rebase
comandos avançados

Primeiro dominem bem:

Pull → Trabalhar → Stage → Commit → Push

Depois disso, Branches serão o próximo passo natural para vocês conseguirem trabalhar separadamente no mesmo TCC com mais segurança.

Para mais informações sobre:
https://chatgpt.com/share/6a8f7d2e-f218-83e9-9f7b-ac1acef18aad


WORK CHATS (Explicação)

**Work Chats** são conversas organizadas dentro de um mesmo projeto.

Eles servem para:

* separar assuntos em chats diferentes;
* manter o contexto geral do projeto;
* reutilizar informações de outros chats relacionados;
* evitar uma conversa única enorme e pesada.

No seu TCC, você pode ter um chat para **Metodologia**, outro para **Código**, outro para **Formulário**, etc., todos dentro do mesmo projeto.

Lembrando que, toda e qualquer alteração que for feita que substituí um arquivo ou altera o conteúdo do link, deverá ser feita criando um novo BRANCH com um PULL REQUEST, como na imagem abaixo(seria a segunda opção não marcada):

<img width="486" height="490" alt="image" src="https://github.com/user-attachments/assets/d4ada1e9-ee6b-40a6-97f6-00e4b13bcf8b" />

Justamente para constuir um versionamento, e após cada Commit detalhar oque foi alterado, entretanto se apenas for adicionado um item e não de fato modificado, então mantenha a primeira opção marcada (COM EXCEÇÃO AO CODIGO ONDE ABSOLUTAMENTE TUDO DEVE SER COMMITADO COM PULL REQUESTS FAZENDO ISTO SOMENTE PELA EXTENSÃO DO VSCODE)

