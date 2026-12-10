const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  const root = document.documentElement;
  const isSilver = root.dataset.theme !== 'silver';
  root.dataset.theme = isSilver ? 'silver' : 'cream';
  themeToggle.textContent = isSilver ? 'Beige Mode' : 'Silver Mode';
  themeColor.content = getComputedStyle(root).getPropertyValue('--theme-color').trim();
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
