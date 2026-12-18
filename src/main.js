// Sticky nav state
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const menuClose = document.getElementById('menuClose');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
};
burger.addEventListener('click', () => setMenu(true));
menuClose.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
});

// Booking form validation
const form = document.getElementById('bookForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(field => {
    const box = field.closest('div');
    const valid = field.value.trim() !== '';
    box.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  if (!ok) return;
  document.getElementById('formMsg').classList.add('ok');
  form.querySelector('button[type=submit]').disabled = true;
  form.querySelector('button[type=submit]').textContent = 'Request sent ✓';
});
