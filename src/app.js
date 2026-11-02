import { messages } from './i18n.js';
import { profile } from './data.js';

const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
const t = messages[lang];
const storage = { set(key, value) { try { localStorage.setItem(key, value); } catch { /* Private browsing must not break controls. */ } } };
const announcement = document.querySelector('#announcement');
let announcementTimer;
function announce(text) {
  if (!announcement) return;
  announcement.textContent = text;
  announcement.classList.add('is-visible');
  clearTimeout(announcementTimer);
  announcementTimer = setTimeout(() => announcement.classList.remove('is-visible'), 3500);
}

document.querySelectorAll('[data-language]').forEach((link) => {
  link.addEventListener('click', () => storage.set('ismail-language', link.dataset.language));
});

const themeButton = document.querySelector('.theme-toggle');
function syncThemeControl() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton?.setAttribute('aria-label', dark ? t.toLight : t.toDark);
  themeButton?.setAttribute('aria-pressed', String(dark));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#15202e' : '#fafaf8');
}
syncThemeControl();
themeButton?.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  storage.set('ismail-theme', theme);
  syncThemeControl();
});

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu(returnFocus = false) {
  navigation?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', t.menuOpen);
  if (returnFocus) menuButton?.focus();
}
menuButton?.addEventListener('click', () => {
  const opened = menuButton.getAttribute('aria-expanded') === 'true';
  if (opened) closeMenu();
  else {
    navigation?.classList.add('is-open');
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', t.menuClose);
  }
});
navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-inner')) closeMenu();
});

const filterButtons = [...document.querySelectorAll('[data-filter]')];
filterButtons.forEach((button) => button.addEventListener('click', () => {
  filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  document.querySelectorAll('[data-category]').forEach((item) => {
    const visible = button.dataset.filter === 'all' || item.dataset.category === button.dataset.filter;
    item.hidden = !visible;
    if (visible) count += 1;
  });
  announce(`${count} ${t.filterCount}`);
}));

document.querySelector('.copy-email')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(profile.email);
    announce(t.copied);
  } catch {
    const email = document.querySelector('.email-address');
    if (email) {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection?.removeAllRanges(); selection?.addRange(range);
    }
    announce(t.copyFailed);
  }
});

const dialog = document.querySelector('.image-dialog');
let imageTrigger;
document.querySelectorAll('[data-image]').forEach((button) => button.addEventListener('click', () => {
  if (!dialog || typeof dialog.showModal !== 'function') { window.open(button.dataset.image, '_blank', 'noopener'); return; }
  imageTrigger = button;
  const image = dialog.querySelector('img');
  image.src = button.dataset.image;
  image.alt = button.dataset.alt;
  dialog.querySelector('.dialog-toolbar p').textContent = button.dataset.caption;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}));
dialog?.querySelector('.close-dialog')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  imageTrigger?.focus();
});

// Keep the navigation useful without expensive scroll handlers.
if ('IntersectionObserver' in window) {
  const links = [...(navigation?.querySelectorAll('a') || [])];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
}
