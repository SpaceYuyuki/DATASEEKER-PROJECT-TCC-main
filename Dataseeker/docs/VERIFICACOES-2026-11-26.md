# Tema compartilhado e Home — 26/11/2026

## Escopo

Home e 11 entradas internas receberam um único script de tema e um único CSS complementar. As duas Homes publicadas foram revisadas. Nenhuma conversão para EJS, alteração de rotas, autenticação, banco ou integração de negócio nesta etapa.

## Verificação do tema

`node --check app/views/components/tema.js` aprovado. Os dez testes de `node --test --test-isolation=none tests/tema.test.cjs` passaram: tema antes do conteúdo, preferência persistida, botões acessíveis, duas abas, eventos antigos, Voltar/Avançar, remoção da preferência, armazenamento bloqueado e inclusão/exclusão das páginas corretas.

Conferência visual em servidor local isolado, com templates existentes renderizados e identidade/respostas de busca em memória, sem MySQL nem contas reais. Tema compartilhado observado entre duas abas e preservado depois de recarregar e navegar. Layouts em 1440 e 390 px; nenhuma rolagem horizontal da página nas 13 entradas verificadas. Conferidos Home, Dashboard, Metas, Equipe, equipe interna, Perfil, Contato e prévia Power BI. Menu de contas, modal de criação de Dashboard e modal de Metas da versão Website receberam contraste claro. Banner fotográfico e ilustrações decorativas conservam suas cores.

## Verificação da Home

Verificação HTTP da preparação: 13 páginas renderizadas e 30 recursos locais responderam 200. Onze arquivos relacionados a login/cadastro/autenticação foram comparados com o repositório ativo por SHA-256 e permaneceram idênticos.

Prévia agora representa a central atual de dashboards com estado vazio. Sobre, Funcionalidades e Como funciona são seções separadas no scroll; abas do cabeçalho e contato institucional removidos. Elementos da miniatura continuam ilustrativos, sem controles ativos nem dados pessoais.

## Limites e pendências anteriores

Esta validação verifica apresentação e preferência do navegador. Não é teste de autenticação, busca SQL ou Power BI real. As suítes antigas de autenticação/rotas não foram repetidas; suas divergências já registradas em 22/11 não foram corrigidas nesta etapa. O modal de `/metas` continua sem o carregamento do script, conforme pendência anterior; sua versão Website foi a usada na revisão visual do modal. Busca contextual de Equipes e publicação estática de fontes EJS continuam pendentes. Manual ainda não tem página implementada.

Detalhes de manutenção: [guia do tema](../app/views/components/TEMA-RESUMO.md) e [continuidade](../Website/Pages/CONTINUIDADE.md).


## Correção da captura da Home — 26/11/2026

Esclarecimento do usuário: usar exatamente a segunda captura enviada, da tela real, e não uma reconstrução em HTML/CSS. Substituída a miniatura nas duas Homes por `/assets/dashboard-captura-home.png`, copiada integralmente do PNG anexado. Imagem responsiva, proporção 1351 × 649 preservada, sem recorte ou filtros; a captura permanece escura também no tema claro, pois suas cores fazem parte do arquivo original. Removidos HTML, símbolos exclusivos e CSS da miniatura descartada.

Este registro substitui a descrição anterior da prévia recriada e de sua adaptação de cores ao tema. As demais seções da Home e o tema compartilhado continuam como implementados. Arquivo original e cópia conferidos por SHA-256; nenhuma imagem gerada nesta correção.
