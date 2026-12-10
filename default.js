const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const overlay = document.getElementById('overlay');
const header = document.querySelector('header');

function toggleMenu(open){
  const isOpen = open ?? !menu.classList.contains('open');
  header.classList.toggle('show', isOpen);
  menu.classList.toggle('open', isOpen);
  burger.classList.toggle('open', isOpen);
  overlay.classList.toggle('show', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
  burger.setAttribute('aria-label', isOpen ? 'Chiudi il menu' : 'Apri il menu');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

burger.addEventListener('click', () => toggleMenu());
overlay.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', e => { if(e.key === 'Escape') toggleMenu(false); });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

