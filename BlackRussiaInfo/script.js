// Плавная подсветка активного раздела при скролле
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Опционально: подсветка пункта навигации при скролле
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav a');

function highlightNav() {
  const scrollY = window.scrollY;
  sections.forEach((section, i) => {
    const top = section.offsetTop - 80;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}

window.addEventListener('scroll', highlightNav);
highlightNav();
