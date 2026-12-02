# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/Home1/RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
> Atualização 27/10/2026: cadastro e login reais concluídos. Páginas internas exigem sessão e possuem Sair; cabeçalho usa identidade da conta. Dados dos módulos continuam ilustrativos. Perfil não oferece mais edição local simulada. Guia: Website/Pages/Login/ETAPA-3.md, a partir da raiz Dataseeker. As referências antigas ao acesso demo/sem autenticação estão superadas.

# Home — resumo e continuidade

## Estado atual

A Home apresenta a identidade do DataSeeker, as funcionalidades propostas, um painel ilustrativo, a seção institucional e o rodapé. Usa HTML/CSS com fonte Inter, fundo escuro e destaques em roxo.

- `app/index.html`: conteúdo, link Entrar para Login e JavaScript inline para alternar tema e destacar links do menu.
- `style/style.css`: layout, cores, componentes e responsividade.
- `assets/`: imagens e marca utilizadas pela página.

**Caminho disponível:** Começar agora → escolha do cadastro → Pessoal ou Corporativo → Acessar Dashboard (demo).

**Entrar abre a tela de Login**, com interações visuais e acesso separado ao Dashboard demo. A autenticação está pendente. Os indicadores e gráficos da Home são ilustrativos; os textos de funcionalidades não significam que esses módulos já estejam implementados.

## Continuidade

1. Preservar a identidade visual e o slogan abaixo da marca no rodapé.
2. Integrar a autenticação na tela de Login, já vinculada a Entrar.
3. Manter Começar agora ligado à escolha de cadastro e conferir os caminhos relativos ao alterar pastas.
4. Atualizar as mensagens de acesso somente quando o fluxo correspondente funcionar.

Na etapa de Login, o aviso antigo de acesso foi substituído pelo link para a nova tela.


## Integração Node/EJS — 15/10/2026

Home original preservada. A versão recebida em app/views/projetos/home.html permanece HTML para abertura direta, com caminhos corrigidos para assets, CSS, Login e Cadastro; conteúdo e aparência equivalentes. Configuração EJS mantida por pedido explícito mais recente. Ver [resumo geral](../../../RESUMO.md).


### Correção de escopo da Home — 15/10/2026

Retirados o controller de renderização, as rotas de Home e o registro HTML como EJS que haviam sido acrescentados por iniciativa do assistente. Mantidas as configurações EJS do ZIP. A Home abre diretamente como HTML, sem servidor.


## Organização de diretórios — 19/10/2026

A Home principal está em Website/Pages/Home1/app/index.html, junto das demais páginas. A cópia recebida na integração foi movida de app/views/projetos/home.html para references/integracao/home-recebida/home.html, apenas como referência histórica. Seu conteúdo e os caminhos relativos foram preservados. A pasta projetos vazia foi retirada. Home1 mantém o nome para preservar todos os links existentes. Nenhuma alteração visual, funcional, de configuração ou de rotas.

O arquivo tests/pages.test.cjs é uma verificação de desenvolvimento adicionada na integração: executado por npm test, confere páginas, links, recursos e respostas de rotas. Não é uma página nem é carregado por elas. Os arquivos .gitkeep são marcadores para versionar pastas vazias, sem lógica executável. Ambos foram preservados; esta organização não acrescenta testes nem funcionalidades.


### Decisão final: uma única Home — 19/10/2026

Por pedido explícito do usuário, a cópia histórica references/integracao/home-recebida/home.html e seu resumo foram excluídos. A única Home da aplicação é Website/Pages/Home1/app/index.html, preservada sem alterações. Os registros anteriores de duas versões ou de cópia histórica estão superados. Nenhum link, estilo ou comportamento foi alterado.


### Revisão da organização — 19/10/2026

Texto de planejamento Controllers/controllers.txt movido, sem alterações, para app/controllers/controllers.txt, junto da estrutura atual de controllers. Pasta antiga vazia retirada. Demais arquivos da aplicação mantidos em seus locais; nenhuma modificação de código, configuração ou caminhos internos.

Comparação da Home excluída no Git com Website/Pages/Home1/app/index.html: HTML equivalente após normalizar caminhos e espaços; JavaScript inline idêntico após normalizar quebras de linha; CSS equivalente, com diferença apenas de quebras de linha. Não havia funcionalidade exclusiva a migrar. A exclusão não incluiu migração de funções.
````
