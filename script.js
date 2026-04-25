/**
 * Raízes Brasileiras - Lógica Interativa
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Glassmorphism Dinâmico no Scroll
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Animações de Entrada Avançadas (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Aciona um pouco antes de aparecer totalmente
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona uma classe para ativar a transição CSS
                entry.target.classList.add('is-visible');
                // Opcional: Descomente abaixo se quiser que a animação rode apenas 1 vez (não repita ao rolar para cima/baixo)
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Seleciona todos os elementos com a classe .fade-in e os observa
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // 3. Smooth Scrolling (Suporte Adicional)
    // O CSS 'scroll-behavior: smooth' na tag html cobre a maioria dos casos reais,
    // mas scripts JS fortalecem links de âncoras se precisarmos calcular a altura da navbar.
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Pega a altura da navbar para descontar do topo
                const headerOffset = document.querySelector('.navbar').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
