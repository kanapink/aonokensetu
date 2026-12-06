const toggle = document.querySelector('.menu-toggle');
const close = document.querySelector('.menu-close');
const setMenu = (open) => {
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
};
toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
close.addEventListener('click', () => setMenu(false));
document.querySelector('.main-nav').addEventListener('click', () => setMenu(false));
document.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
