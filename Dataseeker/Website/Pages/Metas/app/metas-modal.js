// Somente abertura e fechamento da interface. Sem dados ou regras de negócio.
const goalDialog = document.getElementById('create-goal-dialog');
const openGoalDialog = document.querySelector('[data-open-goal-dialog]');

if (goalDialog && openGoalDialog && typeof goalDialog.showModal === 'function') {
  openGoalDialog.addEventListener('click', () => {
    goalDialog.showModal();
  });

  goalDialog.querySelectorAll('[data-close-goal-dialog]').forEach(button => {
    button.addEventListener('click', () => {
      goalDialog.close();
    });
  });

  // Escape e contenção de foco são fornecidos pelo dialog nativo.
  goalDialog.addEventListener('close', () => {
    openGoalDialog.focus();
  });

  openGoalDialog.disabled = false;
}
