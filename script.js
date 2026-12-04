const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const languageToggle = document.getElementById('languageToggle');

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

// Dropdown bisa dibuka dengan klik agar nyaman di desktop maupun perangkat sentuh.
document.querySelectorAll('.drop-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const parent = trigger.closest('.dropdown');
    const willOpen = !parent.classList.contains('open');
    document.querySelectorAll('.dropdown.open').forEach(item => {
      item.classList.remove('open');
      item.querySelector('.drop-trigger')?.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      parent.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown.open').forEach(item => {
      item.classList.remove('open');
      item.querySelector('.drop-trigger')?.setAttribute('aria-expanded', 'false');
    });
  }
});

document.querySelectorAll('#navLinks a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) menuToggle.textContent = '☰';
  });
});

let currentLanguage = 'id';
languageToggle?.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'id' : 'en';
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-en][data-id]').forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageToggle.textContent = currentLanguage === 'en' ? 'ID' : 'EN';
});

document.getElementById('year').textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
