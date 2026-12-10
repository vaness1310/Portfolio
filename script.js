const themeToggle = document.querySelector('.theme-toggle');

themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  const root = document.documentElement;
  const isPink = root.dataset.theme !== 'pink';
  root.dataset.theme = isPink ? 'pink' : 'cream';
  themeToggle.setAttribute('aria-pressed', String(isPink));
});

const lightbox = document.querySelector('.lightbox');
const preview = lightbox.querySelector('img');
const media = lightbox.querySelector('.lightbox-media');
const closeButton = lightbox.querySelector('.lightbox-close');
let activeImageButton;

for (const image of document.querySelectorAll('main img')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'image-trigger';
  button.setAttribute('aria-label', `Enlarge image: ${image.alt}`);
  button.setAttribute('aria-haspopup', 'dialog');
  image.before(button);
  button.append(image);

  button.addEventListener('click', () => {
    activeImageButton = button;
    media.classList.toggle('is-cropped', Boolean(image.closest('.reva-product')));
    preview.alt = image.alt;
    preview.src = image.currentSrc || image.src;
    lightbox.showModal();
  });
}

closeButton.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => {
  preview.removeAttribute('src');
  activeImageButton?.focus({ preventScroll: true });
});
