import './form.js';
import './scale.js';
import './effects.js';
import { createPhotos } from './data.js';
import { renderThumbnails } from './pictures.js';

renderThumbnails(createPhotos());
