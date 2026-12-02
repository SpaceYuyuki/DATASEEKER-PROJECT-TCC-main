# Registro histórico — não usar como estado atual

Documento original: `Website/Pages/Cadastro/RESUMO.md`. Texto preservado antes da consolidação de 04/11/2026; instruções e links abaixo podem estar superados.

````text
# Cadastro — estado atual

Revisão de 27/10/2026: cadastro.js mantém apenas campos e confirmação da senha; prepararFormularioAuth em auth-api.js cuida da interação compartilhada com Login. [Roteiro de estudo](../Login/ROTEIRO-ESTUDO.md).

Os formulários pessoal e corporativo agora enviam POST /auth/cadastro. Campos obrigatórios, confirmação de senha, mostrar/ocultar senha, estado de envio e erros implementados. Nome, e-mail normalizado, hash e campos corporativos são gravados no MySQL; cargo não concede permissão. Duplicidade de e-mail entre os dois tipos é recusada, inclusive com pedidos simultâneos pela aplicação.

Após cadastro, retorna ao Login com confirmação. Demo removido. Os controles de aceite de documentos inexistentes foram retirados; não há aceite jurídico registrado. Convites, confirmação de e-mail e documentos jurídicos ainda precisam de definição.

Implementação ativa: app/views/projetos/pessoal.html e corporativo.html; versões antigas em Website/Pages/Cadastro também atualizadas para não manter o demo. Script compartilhado: app/views/components/cadastro.js. Guia completo: [../Login/ETAPA-3.md](../Login/ETAPA-3.md).
````
