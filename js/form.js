
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
import { isEscapeKey } from './util.js';
import { uploadForm, fileInput } from './upload-form-elements.js';

const MAX_HASHTAGS_COUNT = 5;
const MIN_HASHTAG_LENGTH = 2;
const MAX_HASHTAG_LENGTH = 20;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]+$/u;

const PRISTINE_CONFIG = {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  successClass: 'img-upload__field-wrapper--success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error',
};

const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButtonText = submitButton.textContent;

const getHashtagsError = (value) => {
  const normalizedValue = value.trim().toLowerCase();

  if (!normalizedValue) {
    return '';
  }

  const hashtags = normalizedValue.split(/\s+/);

  if (hashtags.length > MAX_HASHTAGS_COUNT) {
    return `Можно указать не больше ${MAX_HASHTAGS_COUNT} хештегов`;
  }

  const uniqueHashtags = new Set();

  for (const hashtag of hashtags) {
    if (!HASHTAG_PATTERN.test(hashtag) || hashtag.length > MAX_HASHTAG_LENGTH) {
      return `Хештег должен начинаться с #, содержать буквы и цифры и быть длиной от ${MIN_HASHTAG_LENGTH} до ${MAX_HASHTAG_LENGTH} символов`;
    }

    if (uniqueHashtags.has(hashtag)) {
      return 'Хештеги не должны повторяться';
    }

    uniqueHashtags.add(hashtag);
  }

  return '';
};

const initValidation = () => {
  const pristine = new Pristine(uploadForm, PRISTINE_CONFIG, false);

  let hashtagsError = '';

  const validateHashtags = (value) => {
    hashtagsError = getHashtagsError(value);
    return hashtagsError === '';
  };

  pristine.addValidator(
    hashtagsInput,
    validateHashtags,
    () => hashtagsError
  );

  return pristine;
};

const initForm = () => {
  const pristine = initValidation();

  let isSubmitting = false;

  const setSubmitting = (isPending) => {
    isSubmitting = isPending;
    submitButton.disabled = isPending;
    closeButton.disabled = isPending;
    submitButton.textContent = isPending ? 'Публикую...' : submitButtonText;
  };

  const onDocumentKeydown = (evt) => {
    if (!isEscapeKey(evt) || isSubmitting) {
      return;
    }

    const isTextFieldFocused = document.activeElement === hashtagsInput
      || document.activeElement === descriptionInput;

    if (!isTextFieldFocused) {
      evt.preventDefault();
      uploadForm.reset();
    }
  };

  const onCloseButtonClick = (evt) => {
    evt.preventDefault();

    uploadForm.reset();
  };

  const onFormSubmit = async (evt) => {
    evt.preventDefault();

    if (isSubmitting || !pristine.validate()) {
      return;
    }

    setSubmitting(true);

    try {
      await sendData(new FormData(uploadForm));
      uploadForm.reset();
      showSuccessMessage();
    } catch (error) {
      showErrorMessage();
    } finally {
      setSubmitting(false);
    }
  };

  const openUploadForm = () => {
    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');

    document.addEventListener('keydown', onDocumentKeydown);
    closeButton.addEventListener('click', onCloseButtonClick);
    uploadForm.addEventListener('submit', onFormSubmit);
  };

  const onFormReset = () => {
    uploadOverlay.classList.add('hidden');
    document.body.classList.remove('modal-open');

    document.removeEventListener('keydown', onDocumentKeydown);
    closeButton.removeEventListener('click', onCloseButtonClick);
    uploadForm.removeEventListener('submit', onFormSubmit);

    pristine.reset();
  };

  const onFileInputChange = () => {
    if (fileInput.files.length > 0) {
      openUploadForm();
    }
  };

  fileInput.addEventListener('change', onFileInputChange);
  uploadForm.addEventListener('reset', onFormReset);
};

export { initForm };
