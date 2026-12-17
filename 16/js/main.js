import { initForm } from './form.js';
import { initScale } from './scale.js';
import { initEffects } from './effects.js';
import { initImagePreview } from './image-preview.js';
import { getData } from './api.js';
import { initFilters } from './filters.js';
import { renderThumbnails } from './pictures.js';
import { showLoadError } from './messages.js';

getData()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos);
  })
  .catch(() => {
    showLoadError();
  });

initForm();
initScale();
initEffects();
initImagePreview();
