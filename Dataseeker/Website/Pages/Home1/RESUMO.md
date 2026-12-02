# Home — estado atual

Revisado em 04/11/2026. Caminhos de código abaixo partem de Dataseeker.

A entrada `/` redireciona para `app/views/projetos/home.html`, com `static/home.css`. Também existe `Website/Pages/Home1/app/index.html`. A decisão de 19/10 previa uma única Home em Home1; o código atual diverge desse registro. Não foi feita exclusão ou alteração de rota nesta revisão.

Apresentação institucional, indicadores ilustrativos, alternância de tema e navegação estão implementados. Entrar leva ao Login real; Começar agora leva à escolha do cadastro. Fluxo: cadastrar → Login → Dashboard autenticado. Os gráficos e textos promocionais não comprovam integração de BI.

Preservar identidade visual, fonte Inter, roxo, composição e slogan abaixo da marca. A pendência documental de caminho/duplicação deve ser considerada antes de futuras alterações.

## Registros e continuidade

[Atualizações e histórico](../../../docs/ATUALIZACOES.md) · [Roteiro geral](../CONTINUIDADE.md). Esta revisão conferiu documentação e código; não repetiu os testes funcionais das entregas anteriores.


## Organização — 23/11/2026

Acrescentado [guia junto da tela atual](../../../app/views/projetos/HOME-RESUMO.md), com localização, fluxo e pendências. Este resumo e seu histórico foram preservados. [Mapa das pastas e versões paralelas](../../../docs/ORGANIZACAO.md). Sem alteração de telas ou funções.


## Home revisada — 26/11/2026

Pronto: removidas as abas de navegação do cabeçalho e os links institucionais do rodapé. Sobre, Funcionalidades e Como funciona agora são seções distintas ao longo da página, com conteúdo curto. Contato foi retirado da navegação institucional; a indicação Contato permanece apenas na prévia decorativa do menu interno, conforme a tela real.

A prévia antiga de projetos, números e gráfico foi substituída por HTML/CSS da central atual: menu Dashboards/Metas/Equipe, cabeçalho com busca, banner existente e quatro espaços de dashboards. A identidade é genérica; não mostra dados pessoais nem cria painéis. Preservados fonte Inter, roxo, marca e slogan. Os três blocos de funcionalidades mantêm a composição; o terceiro apresenta Equipe em vez de prometer IA ainda não integrada.

As duas Homes publicadas recebem a mesma composição e o mesmo CSS. O script inline de tema foi retirado; ambas carregam `/app/views/components/tema.js` no início do head e `/static/tema.css` depois do estilo local. A preferência é administrada pelo controle compartilhado com as telas internas.

Provisório: a prévia é ilustrativa e seus elementos não são controles clicáveis. Ela acompanha claro/escuro, mas o banner conserva a arte escura do produto. Pendente: integração de negócio e eventual consolidação das duas árvores em uma etapa própria; não houve alteração de rotas nem criação de EJS.


## Correção da captura da Home — 26/11/2026

Esclarecimento do usuário: usar exatamente a segunda captura enviada, da tela real, e não uma reconstrução em HTML/CSS. Substituída a miniatura nas duas Homes por `/assets/dashboard-captura-home.png`, copiada integralmente do PNG anexado. Imagem responsiva, proporção 1351 × 649 preservada, sem recorte ou filtros; a captura permanece escura também no tema claro, pois suas cores fazem parte do arquivo original. Removidos HTML, símbolos exclusivos e CSS da miniatura descartada.

Este registro substitui a descrição anterior da prévia recriada e de sua adaptação de cores ao tema. As demais seções da Home e o tema compartilhado continuam como implementados. Arquivo original e cópia conferidos por SHA-256; nenhuma imagem gerada nesta correção.


## Logos originais por tema — 26/11/2026

Corrigida a marca nas páginas com tema compartilhado: `tema.js` escolhe `/assets/logobranca.png` no escuro e `/assets/logopreta.png` no claro para todas as imagens de marca, incluindo cabeçalho, menu e rodapé. São os arquivos existentes do projeto, sem edição da imagem. Removido o filtro CSS que escurecia a logo branca e apagava os detalhes roxos. A escolha acompanha o mesmo fluxo de tema, inclusive recarga, outras abas e Voltar/Avançar, sem novo armazenamento ou controlador. Login/cadastro e a captura original da Home permanecem preservados.
