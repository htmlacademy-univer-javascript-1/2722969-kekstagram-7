
import { uploadForm, fileInput, previewImage } from './upload-form-elements.js';

const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const PERCENT_BASE = 100;

const initScale = () => {
  const scaleInput = uploadForm.querySelector('.scale__control--value');
  const smallerButton = uploadForm.querySelector('.scale__control--smaller');
  const biggerButton = uploadForm.querySelector('.scale__control--bigger');

  const setScale = (value) => {
    scaleInput.value = `${value}%`;
    previewImage.style.transform = `scale(${value / PERCENT_BASE})`;
  };

  const onSmallerButtonClick = () => {
    const currentScale = parseInt(scaleInput.value, 10);
    setScale(Math.max(MIN_SCALE, currentScale - SCALE_STEP));
  };

  const onBiggerButtonClick = () => {
    const currentScale = parseInt(scaleInput.value, 10);
    setScale(Math.min(MAX_SCALE, currentScale + SCALE_STEP));
  };

  const onFileInputChange = () => {
    if (fileInput.files.length > 0) {
      smallerButton.addEventListener('click', onSmallerButtonClick);
      biggerButton.addEventListener('click', onBiggerButtonClick);
    }
  };

  const onFormReset = () => {
    smallerButton.removeEventListener('click', onSmallerButtonClick);
    biggerButton.removeEventListener('click', onBiggerButtonClick);

    setScale(MAX_SCALE);
  };

  fileInput.addEventListener('change', onFileInputChange);
  uploadForm.addEventListener('reset', onFormReset);

  setScale(MAX_SCALE);
};

export { initScale };
