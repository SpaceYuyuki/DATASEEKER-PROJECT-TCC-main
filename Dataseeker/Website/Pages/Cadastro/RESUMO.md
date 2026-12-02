# Cadastro — estado atual

Revisado em 04/11/2026. Caminhos de código abaixo partem de Dataseeker.

Implementação usada por `/cadastro`: `app/views/projetos/cadastro.html`, `pessoal.html` e `corporativo.html`. Os formulários usam `app/views/components/cadastro.js` e `auth-api.js`; também existem versões em Website/Pages/Cadastro.

POST `/auth/cadastro` valida campos e confirmação, normaliza e-mail, gera hash bcrypt e grava no MySQL. O servidor recusa duplicidade entre tipos com transação/trava. Papel sempre `user`; cargo não concede administração. Nome do responsável corporativo vai para `nome_corp`. Cadastro não cria empresa/equipe nem vínculo de participação.

Após sucesso, abre `/login?cadastro=ok`; não autentica automaticamente. Mostrar senha, bloqueio durante envio, mensagens e falhas usam a função compartilhada. Demo removido. Aceite de Termos/Privacidade não é registrado, pois os documentos não estão definidos. Confirmação de e-mail, convites e documentos jurídicos seguem pendentes.

Leia [integração](INTEGRACAO.md), [guia de autenticação](../Login/ETAPA-3.md) e [banco](../../../database/RESUMO.md).

## Registros e continuidade

[Atualizações e histórico](../../../docs/ATUALIZACOES.md) · [Roteiro geral](../CONTINUIDADE.md). Esta revisão conferiu documentação e código; não repetiu os testes funcionais das entregas anteriores.


## Organização — 23/11/2026

Acrescentado [guia junto da tela atual](../../../app/views/projetos/CADASTRO-RESUMO.md), com localização, fluxo e pendências. Este resumo e seu histórico foram preservados. [Mapa das pastas e versões paralelas](../../../docs/ORGANIZACAO.md). Sem alteração de telas ou funções.
