// Interação local de demonstração; substituir o estado pela API autenticada na integração.
(() => {
  const form = document.querySelector('#profile-form');
  const editor = document.querySelector('#profile-editor');
  const editButton = document.querySelector('#edit-profile');
  const feedback = document.querySelector('#profile-feedback');
  let profile = Object.fromEntries(new FormData(form));
  function closeEditor() {
    editor.hidden = true;
    editButton.setAttribute('aria-expanded', 'false');
    editButton.focus();
  }
  editButton.setAttribute('aria-controls', 'profile-editor');
  editButton.setAttribute('aria-expanded', 'false');
  editButton.addEventListener('click', () => {
    if (!editor.hidden) return form.elements.nome.focus();
    for (const [key, value] of Object.entries(profile)) form.elements[key].value = value;
    feedback.textContent = '';
    editor.hidden = false;
    editButton.setAttribute('aria-expanded', 'true');
    form.elements.nome.focus();
  });
  document.querySelector('#cancel-edit').addEventListener('click', closeEditor);
  editor.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeEditor(); }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const input of form.querySelectorAll('input')) input.value = input.value.trim();
    if (!form.reportValidity()) return;
    profile = Object.fromEntries(new FormData(form));
    for (const element of document.querySelectorAll('[data-profile]')) {
      const key = element.dataset.profile;
      const value = profile[key];
      element.textContent = key === 'nascimento' && value
        ? new Date(value + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
        : value || 'Não informado';
    }
    const words = profile.nome.split(/\s+/);
    document.querySelector('[data-initials]').textContent = (words[0][0] + (words.length > 1 ? words.at(-1)[0] : '')).toUpperCase();
    document.querySelector('.account-copy strong').textContent = 'Olá, ' + words[0] + '!';
    document.querySelector('.account-copy > span').textContent = profile.empresa || 'Empresa não informada';
    document.querySelector('.account .avatar').textContent = words[0][0].toUpperCase();
    closeEditor();
    feedback.textContent = 'Perfil atualizado nesta demonstração. Ao recarregar, os dados de exemplo voltam.';
  });
})();
