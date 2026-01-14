document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burgerMenu');
    const navLinks = document.getElementById('navLinks');

    // Toggle menu mobile [cite: 25, 70]
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animation simple du burger (optionnel)
        burger.style.opacity = navLinks.classList.contains('active') ? "0.5" : "1";
    });

    // Fermer le menu si on clique sur un lien (pour mobile)
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            burger.style.opacity = "1";
        });
    });
});