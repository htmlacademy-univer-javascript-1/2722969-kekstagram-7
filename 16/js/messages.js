const showMessage = (type) => {
  const template = document.querySelector(`#${type}`).content;
  const message = template.querySelector(`.${type}`).cloneNode(true);
  const button = message.querySelector(`.${type}__button`);
  const wasModalOpen = document.body.classList.contains('modal-open');
  const previousFocus = document.activeElement;

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);

    if (!wasModalOpen) {
      document.body.classList.remove('modal-open');
    }

    if (previousFocus && previousFocus.isConnected) {
      previousFocus.focus();
    }
  };

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target.closest(`.${type}__button`)) {
      closeMessage();
    }
  });

  if (type === 'error') {
    message.querySelector('.error__title').textContent = 'Не удалось отправить фотографию';
    button.textContent = 'Вернуться к форме';
  }

  document.body.append(message);
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown, true);
  button.focus();
};

const showSuccessMessage = () => showMessage('success');
const showErrorMessage = () => showMessage('error');

const showLoadError = () => {
  const message = document.createElement('div');
  message.classList.add('data-error');
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать ещё раз.';
  document.querySelector('.pictures').prepend(message);
};

export { showSuccessMessage, showErrorMessage, showLoadError };
