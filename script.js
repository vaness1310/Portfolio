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

const copyEmail = document.querySelector('.copy-email');
const emailLink = document.querySelector('.footer-email a');
let copyFeedbackTimer;

if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailLink.getAttribute('href').slice('mailto:'.length));
      copyEmail.textContent = 'Copied!';
    } catch {
      copyEmail.textContent = 'Try again';
    }

    clearTimeout(copyFeedbackTimer);
    copyFeedbackTimer = setTimeout(() => {
      copyEmail.textContent = 'Copy';
    }, 2000);
  });
}

// Prevent Safari's native pull gesture when it starts at a page edge.
let scrollTouch;
document.addEventListener('touchstart', event => {
  scrollTouch = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

document.addEventListener('touchmove', event => {
  if (!scrollTouch || event.touches.length !== 1 || window.visualViewport?.scale > 1) return;

  const touch = event.touches[0];
  const dx = touch.clientX - scrollTouch.clientX;
  const dy = touch.clientY - scrollTouch.clientY;
  if (touch.identifier !== scrollTouch.identifier || Math.abs(dy) <= Math.abs(dx)) return;

  const page = document.scrollingElement;
  const atTop = page.scrollTop <= 0;
  const atBottom = page.scrollTop + page.clientHeight >= page.scrollHeight - 1;
  if (event.cancelable && ((atTop && dy > 0) || (atBottom && dy < 0))) {
    event.preventDefault();
  }
}, { passive: false });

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
