const initEffects = () => {
  const EFFECTS = {
    chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
    sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
    marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
    phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
    heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
  };

  const uploadForm = document.querySelector('.img-upload__form');
  const previewImage = uploadForm.querySelector('.img-upload__preview img');
  const effectsList = uploadForm.querySelector('.effects__list');
  const effectContainer = uploadForm.querySelector('.img-upload__effect-level');
  const effectLevelInput = uploadForm.querySelector('.effect-level__value');
  const slider = uploadForm.querySelector('.effect-level__slider');
  const originalEffect = effectsList.querySelector('[value="none"]');

  let currentEffect = 'none';

  noUiSlider.create(slider, {
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
    connect: 'lower',
  });

  slider.noUiSlider.on('update', () => {
    if (currentEffect === 'none') {
      previewImage.style.filter = '';
      effectLevelInput.value = '';
      return;
    }

    const effect = EFFECTS[currentEffect];
    const value = Number(slider.noUiSlider.get());

    effectLevelInput.value = value;
    previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
  });

  const resetEffects = () => {
    currentEffect = 'none';
    originalEffect.checked = true;
    effectContainer.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelInput.value = '';
  };

  effectsList.addEventListener('change', (evt) => {
    if (!evt.target.matches('.effects__radio')) {
      return;
    }

    currentEffect = evt.target.value;

    if (currentEffect === 'none') {
      resetEffects();
      return;
    }

    const effect = EFFECTS[currentEffect];

    effectContainer.classList.remove('hidden');
    slider.noUiSlider.updateOptions({
      range: { min: effect.min, max: effect.max },
      step: effect.step,
      start: effect.max,
    });
  });

  uploadForm.addEventListener('reset', resetEffects);
  resetEffects();
};

export { initEffects };
