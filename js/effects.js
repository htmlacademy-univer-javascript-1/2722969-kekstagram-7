
import { uploadForm, fileInput, previewImage } from './upload-form-elements.js';

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const ORIGINAL_EFFECT = 'none';
const SLIDER_UPDATE_EVENT = 'update.effects';

const effectsList = uploadForm.querySelector('.effects__list');
const effectContainer = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelInput = uploadForm.querySelector('.effect-level__value');
const slider = uploadForm.querySelector('.effect-level__slider');
const originalEffect = effectsList.querySelector(`[value="${ORIGINAL_EFFECT}"]`);

const updateSliderOptions = (effect) => {
  slider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max,
  });
};

const initEffects = () => {
  let currentEffect = ORIGINAL_EFFECT;

  const initialEffect = EFFECTS.chrome;

  noUiSlider.create(slider, {
    range: { min: initialEffect.min, max: initialEffect.max },
    start: initialEffect.max,
    step: initialEffect.step,
    connect: 'lower',
  });

  const onSliderUpdate = () => {
    const effect = EFFECTS[currentEffect];
    const value = Number(slider.noUiSlider.get());

    effectLevelInput.value = value;
    previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
  };

  const resetEffects = () => {
    slider.noUiSlider.off(SLIDER_UPDATE_EVENT);

    currentEffect = ORIGINAL_EFFECT;
    originalEffect.checked = true;
    effectContainer.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelInput.value = '';
  };

  const onEffectsListChange = (evt) => {
    currentEffect = evt.target.value;

    if (currentEffect === ORIGINAL_EFFECT) {
      resetEffects();
      return;
    }

    const effect = EFFECTS[currentEffect];

    slider.noUiSlider.off(SLIDER_UPDATE_EVENT);
    effectContainer.classList.remove('hidden');

    updateSliderOptions(effect);

    slider.noUiSlider.on(SLIDER_UPDATE_EVENT, onSliderUpdate);
  };

  const onFileInputChange = () => {
    if (fileInput.files.length > 0) {
      effectsList.addEventListener('change', onEffectsListChange);
    }
  };

  const onFormReset = () => {
    effectsList.removeEventListener('change', onEffectsListChange);
    resetEffects();
  };

  fileInput.addEventListener('change', onFileInputChange);
  uploadForm.addEventListener('reset', onFormReset);

  resetEffects();
};

export { initEffects };
