import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const initForm = () => {
  const MAX_HASHTAGS_COUNT = 5;
  const MAX_HASHTAG_LENGTH = 20;
  const HASHTAG_PATTERN = /^#[\p{L}\p{N}]+$/u;

  const uploadForm = document.querySelector('.img-upload__form');
  const fileInput = uploadForm.querySelector('.img-upload__input');
  const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
  const closeButton = uploadForm.querySelector('.img-upload__cancel');
  const submitButton = uploadForm.querySelector('.img-upload__submit');
  const hashtagsInput = uploadForm.querySelector('.text__hashtags');
  const descriptionInput = uploadForm.querySelector('.text__description');
  const submitButtonText = submitButton.textContent;

  let isSubmitting = false;

  const pristine = new Pristine(uploadForm, {
    classTo: 'img-upload__field-wrapper',
    errorClass: 'img-upload__field-wrapper--error',
    successClass: 'img-upload__field-wrapper--success',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextTag: 'div',
    errorTextClass: 'img-upload__error',
  }, false);

  const getHashtags = (value) => value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const validateHashtagsFormat = (value) => getHashtags(value).every(
    (hashtag) => HASHTAG_PATTERN.test(hashtag)
      && hashtag.length <= MAX_HASHTAG_LENGTH
  );

  const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS_COUNT;

  const validateHashtagsUnique = (value) => {
    const hashtags = getHashtags(value);
    return new Set(hashtags).size === hashtags.length;
  };

  pristine.addValidator(
    hashtagsInput,
    validateHashtagsFormat,
    'Хештег должен начинаться с #, содержать буквы и цифры и быть длиной от 2 до 20 символов'
  );

  pristine.addValidator(
    hashtagsInput,
    validateHashtagsCount,
    'Можно указать не больше пяти хештегов'
  );

  pristine.addValidator(
    hashtagsInput,
    validateHashtagsUnique,
    'Хештеги не должны повторяться'
  );

  function onDocumentKeydown(evt) {
    if (evt.key !== 'Escape' || isSubmitting) {
      return;
    }

    const isTextFieldFocused = document.activeElement === hashtagsInput
      || document.activeElement === descriptionInput;

    if (!isTextFieldFocused) {
      evt.preventDefault();
      uploadForm.reset();
    }
  }

  const openUploadForm = () => {
    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  };

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      openUploadForm();
    }
  });

  uploadForm.addEventListener('reset', () => {
    uploadOverlay.classList.add('hidden');
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', onDocumentKeydown);
    pristine.reset();
  });

  closeButton.addEventListener('click', (evt) => {
    evt.preventDefault();

    if (!isSubmitting) {
      uploadForm.reset();
    }
  });

  uploadForm.addEventListener('submit', async (evt) => {
    evt.preventDefault();

    if (isSubmitting || !pristine.validate()) {
      return;
    }

    isSubmitting = true;
    submitButton.disabled = true;
    closeButton.disabled = true;
    submitButton.textContent = 'Публикую...';

    try {
      await sendData(new FormData(uploadForm));
      uploadForm.reset();
      showSuccessMessage();
    } catch (error) {
      showErrorMessage();
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
      closeButton.disabled = false;
      submitButton.textContent = submitButtonText;
    }
  });
};

export { initForm };
