const initImagePreview = () => {
  const uploadForm = document.querySelector('.img-upload__form');
  const fileInput = uploadForm.querySelector('.img-upload__input');
  const previewImage = uploadForm.querySelector('.img-upload__preview img');
  const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
  const defaultImage = previewImage.getAttribute('src');

  let previewUrl = null;

  const resetPreview = () => {
    previewImage.src = defaultImage;

    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = '';
    });

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      previewUrl = null;
    }
  };

  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];

    if (!file) {
      return;
    }

    resetPreview();
    previewUrl = URL.createObjectURL(file);
    previewImage.src = previewUrl;

    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url("${previewUrl}")`;
    });
  });

  uploadForm.addEventListener('reset', resetPreview);
};

export { initImagePreview };
