// =========================================
// MENU MOBILE
// =========================================
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

// Abre e fecha o menu ao clicar no ícone hambúrguer
mobileMenu.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Fecha o menu automaticamente quando um link é clicado
document.querySelectorAll('.nav-link, .btn-header').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// =========================================
// FAQ (PERGUNTAS FREQUENTES) - EFEITO ACORDEÃO
// =========================================
const faqPerguntas = document.querySelectorAll('.faq-pergunta');

faqPerguntas.forEach(pergunta => {
  pergunta.addEventListener('click', () => {
    const item = pergunta.parentElement;
    
    // Abre/Fecha o item clicado
    item.classList.toggle('active');
    
    // Fecha os outros itens que estiverem abertos
    document.querySelectorAll('.faq-item').forEach(outroItem => {
      if (outroItem !== item) {
        outroItem.classList.remove('active');
      }
    });
  });
});