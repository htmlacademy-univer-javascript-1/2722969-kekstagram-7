
import { isEscapeKey } from './util.js';

const messageTemplates = {
  success: document.querySelector('#success').content.querySelector('.success'),
  error: document.querySelector('#error').content.querySelector('.error'),
};

const picturesContainer = document.querySelector('.pictures');

const showMessage = (type) => {
  const message = messageTemplates[type].cloneNode(true);
  const button = message.querySelector(`.${type}__button`);
  const wasModalOpen = document.body.classList.contains('modal-open');
  const previousFocus = document.activeElement;

  const closeMessage = () => {
    document.removeEventListener('keydown', onDocumentKeydown, true);
    message.removeEventListener('click', onMessageClick);

    message.remove();

    if (!wasModalOpen) {
      document.body.classList.remove('modal-open');
    }

    if (previousFocus && previousFocus.isConnected) {
      previousFocus.focus();
    }
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  function onMessageClick(evt) {
    if (evt.target === message || button.contains(evt.target)) {
      closeMessage();
    }
  }

  if (type === 'error') {
    message.querySelector('.error__title').textContent = 'Не удалось отправить фотографию';
    button.textContent = 'Вернуться к форме';
  }

  document.body.append(message);
  document.body.classList.add('modal-open');

  message.addEventListener('click', onMessageClick);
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
  picturesContainer.prepend(message);
};

export { showSuccessMessage, showErrorMessage, showLoadError };
