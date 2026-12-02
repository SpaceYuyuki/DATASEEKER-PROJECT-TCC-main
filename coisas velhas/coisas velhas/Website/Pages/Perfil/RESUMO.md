# Perfil — resumo e continuidade

Fonte: [Tela de perfil](https://chatgpt.com/c/6abfb7b2-9d3c-83e9-aa4a-26a7334b647c), versão final consultada em 02/10/2026. Captura de referência no workspace: references/dataseeker-perfil-final-captura.png; não é usada na página.

## Pronto

- Perfil com banner, identificação, informações pessoais/profissionais, participação e segurança. Sem status, e-mail junto ao nome ou divisória nessa área, conforme as últimas correções. Setor usa ícone de pasta.
- Avatar de iniciais e ilustração de perfil em CSS/SVG substituem as fotografias da referência. Nome e contagens são exemplos; e-mail usa example.com. Equipes e contagens não são relacionamentos reais.
- Sidebar com Perfil acessível a partir de Dashboard, Metas e Equipe. Links de participação abrem as respectivas centrais, sem filtros.
- Editar perfil abre formulário na mesma página: nome, e-mail, telefone, nascimento, cargo, empresa e setor. Nome/e-mail obrigatórios, validação nativa, Salvar atualiza a visualização e a identificação desta página; Cancelar/Escape descartam a edição e devolvem o foco.
- Dados ficam apenas em memória JavaScript; recarregar ou sair restaura o exemplo. Sem localStorage, envio, API, autenticação ou EJS. Telefone e demais campos opcionais não têm validação de negócio.

## Provisório e pendente

- Alterar senha e Gerenciar acesso continuam desativados. Equipes, contagens e cabeçalhos de outras páginas não são sincronizados. Não confundir edição local com atualização de conta.
- Integrar Node.js/DAO somente na etapa funcional: consultar usuário autenticado, autorização dos campos e vínculo empresarial, validação no servidor e persistência; definir confirmação de mudança de e-mail. A empresa editável aqui é apenas exemplo, não concede vínculo/permissão.
- Substituir os exemplos por dados autorizados e relações reais. Definir carregamento, vazio, erro e feedback de salvamento antes da integração; preservar rascunho em falha. Implementar fluxos de senha/acesso separadamente.
- Conferir edição, cancelamento, e-mail inválido, dados opcionais vazios, texto longo, recarga e navegação em desktop/celular.

## Verificação realizada

Conferidos desktop 1440px e celular 390px sem transbordamento horizontal. Testados e-mail inválido, salvar nome/e-mail, cancelar, Escape, retorno do foco, recarga e Dashboard → Perfil. Sintaxe JavaScript validada com node --check.

