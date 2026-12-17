import { debounce, getRandomInteger } from './util.js';
import { renderThumbnails } from './pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const FILTER_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  for (let index = shuffledPhotos.length - 1; index > 0; index--) {
    const randomIndex = getRandomInteger(0, index);

    [shuffledPhotos[index], shuffledPhotos[randomIndex]] = [
      shuffledPhotos[randomIndex],
      shuffledPhotos[index],
    ];
  }

  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

const initFilters = (photos) => {
  const sourcePhotos = photos.slice();
  let currentFilter = 'filter-default';

  const renderFilteredPhotos = debounce(() => {
    let filteredPhotos;

    switch (currentFilter) {
      case 'filter-random':
        filteredPhotos = getRandomPhotos(sourcePhotos);
        break;
      case 'filter-discussed':
        filteredPhotos = sourcePhotos.slice().sort(
          (first, second) => second.comments.length - first.comments.length
        );
        break;
      default:
        filteredPhotos = sourcePhotos;
    }

    renderThumbnails(filteredPhotos);
  }, FILTER_DELAY);

  filtersContainer.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button || button.classList.contains('img-filters__button--active')) {
      return;
    }

    filterButtons.forEach((filterButton) => {
      filterButton.classList.toggle(
        'img-filters__button--active',
        filterButton === button
      );
    });

    currentFilter = button.id;
    renderFilteredPhotos();
  });

  filtersContainer.classList.remove('img-filters--inactive');
};

export { initFilters };

