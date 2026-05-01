// Controla o menu mobile de forma acessível.
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');

menuToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Fecha o menu mobile quando o usuário clica em algum link.
document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Anima os blocos quando entram na área visível da tela.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

// Filtro simples de produtos por categoria.
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const selectedFilter = button.dataset.filter;

    productCards.forEach((card) => {
      const shouldShow = selectedFilter === 'todos' || card.dataset.category === selectedFilter;
      card.classList.toggle('hide', !shouldShow);
    });
  });
});

// Accordion das dúvidas frequentes.
document.querySelectorAll('.accordion').forEach((accordion) => {
  accordion.addEventListener('click', () => {
    const panel = accordion.nextElementSibling;
    const isOpen = panel.classList.contains('open');

    document.querySelectorAll('.accordion-panel').forEach((item) => item.classList.remove('open'));
    document.querySelectorAll('.accordion').forEach((item) => item.classList.remove('active'));

    if (!isOpen) {
      panel.classList.add('open');
      accordion.classList.add('active');
    }
  });
});
