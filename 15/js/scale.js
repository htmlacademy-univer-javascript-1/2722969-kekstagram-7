const initScale = () => {
  const MIN_SCALE = 25;
  const MAX_SCALE = 100;
  const SCALE_STEP = 25;

  const uploadForm = document.querySelector('.img-upload__form');
  const previewImage = uploadForm.querySelector('.img-upload__preview img');
  const scaleInput = uploadForm.querySelector('.scale__control--value');
  const smallerButton = uploadForm.querySelector('.scale__control--smaller');
  const biggerButton = uploadForm.querySelector('.scale__control--bigger');

  const setScale = (value) => {
    scaleInput.value = `${value}%`;
    previewImage.style.transform = `scale(${value / 100})`;
  };

  smallerButton.addEventListener('click', () => {
    const currentScale = parseInt(scaleInput.value, 10);
    setScale(Math.max(MIN_SCALE, currentScale - SCALE_STEP));
  });

  biggerButton.addEventListener('click', () => {
    const currentScale = parseInt(scaleInput.value, 10);
    setScale(Math.min(MAX_SCALE, currentScale + SCALE_STEP));
  });

  uploadForm.addEventListener('reset', () => {
    setScale(MAX_SCALE);
  });

  setScale(MAX_SCALE);
};

export { initScale };
