
import { uploadForm, fileInput, previewImage } from './upload-form-elements.js';

const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const defaultImage = previewImage.src;

const initImagePreview = () => {
  let previewUrl = null;

  const revokePreviewUrl = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      previewUrl = null;
    }
  };

  const onFormReset = () => {
    previewImage.src = defaultImage;

    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = '';
    });

    revokePreviewUrl();
  };

  const onFileInputChange = () => {
    const file = fileInput.files[0];

    if (!file) {
      return;
    }

    revokePreviewUrl();

    previewUrl = URL.createObjectURL(file);
    previewImage.src = previewUrl;

    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url("${previewUrl}")`;
    });
  };

  fileInput.addEventListener('change', onFileInputChange);
  uploadForm.addEventListener('reset', onFormReset);
};

export { initImagePreview };
