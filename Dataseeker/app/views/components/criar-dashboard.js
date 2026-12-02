// Interações locais da interface. Sem upload, leitura de planilhas ou criação real.
(() => {
  'use strict';

  const dialog = document.getElementById('create-dashboard-dialog');
  const triggers = document.querySelectorAll('[data-open-dashboard-dialog]');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const fileInput = document.getElementById('dashboard-file');
  const dropzone = document.getElementById('dashboard-dropzone');
  const selectedFile = document.getElementById('dashboard-selected-file');
  const fileName = document.getElementById('dashboard-file-name');
  const fileError = document.getElementById('dashboard-file-error');
  const previewMessage = document.getElementById('dashboard-preview-message');
  const initialMessage = previewMessage.textContent.trim();
  let opener = null;

  triggers.forEach(trigger => {
    trigger.disabled = false;
    trigger.addEventListener('click', () => {
      opener = trigger;
      dialog.showModal();
    });
  });

  dialog.querySelectorAll('[data-close-dashboard-dialog]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('close', () => {
    dropzone.classList.remove('is-dragging');
    opener?.focus();
  });

  function clearSelection() {
    fileInput.value = '';
    selectedFile.hidden = true;
    fileName.textContent = '';
    fileError.hidden = true;
    fileError.textContent = '';
    previewMessage.textContent = initialMessage;
  }

  function selectFile(files) {
    if (!files.length) return;
    const file = files[0];
    if (files.length !== 1 || !/\.(xlsx|xls|csv)$/i.test(file.name)) {
      clearSelection();
      fileError.textContent = 'Selecione um único arquivo Excel (.xlsx, .xls) ou CSV.';
      fileError.hidden = false;
      return;
    }
    fileError.hidden = true;
    fileError.textContent = '';
    fileName.textContent = file.name;
    selectedFile.hidden = false;
    previewMessage.textContent = 'Arquivo selecionado no computador. A leitura e a prévia dos dados ainda não estão disponíveis.';
    // Não ler conteúdo nem persistir o arquivo nesta etapa visual.
    // A extensão é somente um filtro de interface, não validação de conteúdo.
  }

  fileInput.addEventListener('change', () => selectFile(fileInput.files));
  document.getElementById('dashboard-remove-file').addEventListener('click', () => {
    clearSelection();
    fileInput.focus();
  });

  // Impede que arrastar um arquivo sobre o modal navegue para ele.
  dialog.addEventListener('dragover', event => event.preventDefault());
  dialog.addEventListener('drop', event => event.preventDefault());
  dropzone.addEventListener('dragover', event => {
    event.preventDefault();
    dropzone.classList.add('is-dragging');
  });
  dropzone.addEventListener('dragleave', event => {
    if (!dropzone.contains(event.relatedTarget)) {
      dropzone.classList.remove('is-dragging');
    }
  });
  dropzone.addEventListener('drop', event => {
    event.preventDefault();
    dropzone.classList.remove('is-dragging');
    fileInput.value = '';
    selectFile(event.dataTransfer.files);
  });
})();
