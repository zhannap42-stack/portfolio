const header = document.querySelector('.case-header');
const toggle = header.querySelector('.case-menu-button');
const mobileNav = header.querySelector('.case-mobile-sections');
const links = [...header.querySelectorAll('[data-case-anchor]')];
const sections = [...new Set(links.map(link => link.hash))].map(hash => document.getElementById(hash.slice(1))).filter(Boolean);
function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  mobileNav.hidden = true;
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  mobileNav.hidden = !open;
});
mobileNav.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    closeMenu();
    toggle.focus();
  }
});
const desktop = matchMedia('(min-width: 1051px)');
desktop.addEventListener('change', () => { if (desktop.matches) closeMenu(); });
let scheduled = false;
function updateSection() {
  scheduled = false;
  const limit = header.getBoundingClientRect().bottom + 40;
  let active = null;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= limit) active = section.id;
  }
  for (const link of links) {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
function scheduleUpdate() {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateSection); }
}
window.addEventListener('scroll', scheduleUpdate, {passive:true});
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('load', scheduleUpdate);
updateSection();
