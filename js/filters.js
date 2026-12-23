
import { debounce, getRandomInteger } from './util.js';
import { renderThumbnails } from './pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const FILTER_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const photosCount = Math.min(RANDOM_PHOTOS_COUNT, shuffledPhotos.length);

  for (let index = 0; index < photosCount; index++) {
    const randomIndex = getRandomInteger(index, shuffledPhotos.length - 1);

    [shuffledPhotos[index], shuffledPhotos[randomIndex]] = [
      shuffledPhotos[randomIndex],
      shuffledPhotos[index],
    ];
  }

  return shuffledPhotos.slice(0, photosCount);
};

const initFilters = (photos) => {
  const sourcePhotos = photos.slice();

  const discussedPhotos = sourcePhotos.slice().sort(
    (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length
  );

  let activeFilterButton = filtersContainer.querySelector('.img-filters__button--active');

  const renderFilteredPhotos = debounce(() => {
    let filteredPhotos;

    switch (activeFilterButton.id) {
      case 'filter-random':
        filteredPhotos = getRandomPhotos(sourcePhotos);
        break;
      case 'filter-discussed':
        filteredPhotos = discussedPhotos;
        break;
      default:
        filteredPhotos = sourcePhotos;
    }

    renderThumbnails(filteredPhotos);
  }, FILTER_DELAY);

  const onFiltersContainerClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button || button === activeFilterButton) {
      return;
    }

    activeFilterButton.classList.remove('img-filters__button--active');
    button.classList.add('img-filters__button--active');

    activeFilterButton = button;

    renderFilteredPhotos();
  };

  filtersContainer.addEventListener('click', onFiltersContainerClick);
  filtersContainer.classList.remove('img-filters--inactive');
};

export { initFilters };
