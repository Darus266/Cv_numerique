        document.addEventListener('DOMContentLoaded', () => {
            
            // 1. GESTION DE LA NAVIGATION AU SCROLL
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // 2. MENU MOBILE
            const burger = document.querySelector('.burger');
            const nav = document.querySelector('.nav-links');
            const navLinks = document.querySelectorAll('.nav-links li');

            burger.addEventListener('click', () => {
                nav.classList.toggle('active');
                
                // Animation burger icon
                const icon = burger.querySelector('i');
                if (nav.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });

            // Fermer le menu au clic sur un lien
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    nav.classList.remove('active');
                    burger.querySelector('i').classList.remove('fa-times');
                    burger.querySelector('i').classList.add('fa-bars');
                });
            });

            // 3. SCROLL REVEAL ANIMATION (Le cœur de l'effet demandé)
            // Utilisation de IntersectionObserver pour de meilleures performances
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.15 // Déclenche quand 15% de l'élément est visible
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        // Optionnel : arrêter d'observer une fois animé
                        // observer.unobserve(entry.target); 
                    }
                });
            }, observerOptions);

            const revealElements = document.querySelectorAll('.reveal');
            revealElements.forEach(el => observer.observe(el));
        });
