
import { isEscapeKey } from './util.js';

const COMMENTS_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const caption = bigPicture.querySelector('.social__caption');
const commentsList = bigPicture.querySelector('.social__comments');
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentTemplate = commentsList.querySelector('.social__comment');

let photoComments = [];
let shownCommentsCount = 0;

const createComment = ({ avatar, name, message }) => {
  const comment = commentTemplate.cloneNode(true);
  const picture = comment.querySelector('.social__picture');

  picture.src = avatar;
  picture.alt = name;
  comment.querySelector('.social__text').textContent = message;

  return comment;
};

const renderComments = () => {
  const nextComments = photoComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_STEP
  );

  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.append(createComment(comment));
  });

  commentsList.append(fragment);
  shownCommentsCount += nextComments.length;

  commentsCount.textContent = photoComments.length;

  commentCount.replaceChildren(
    `${shownCommentsCount} из `,
    commentsCount,
    ' комментариев'
  );

  const isAllCommentsShown = shownCommentsCount >= photoComments.length;

  commentsLoader.classList.toggle('hidden', isAllCommentsShown);

  if (isAllCommentsShown) {
    commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  } else {
    commentsLoader.addEventListener('click', onCommentsLoaderClick);
  }
};

function onCommentsLoaderClick() {
  renderComments();
}

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  closeButton.removeEventListener('click', onCloseButtonClick);
};

function onCloseButtonClick() {
  closeBigPicture();
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

const openBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImage.src = url;
  bigPictureImage.alt = description;
  likesCount.textContent = likes;
  caption.textContent = description;

  photoComments = comments;
  shownCommentsCount = 0;
  commentsList.replaceChildren();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  renderComments();

  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.addEventListener('click', onCloseButtonClick);
};

export { openBigPicture };
