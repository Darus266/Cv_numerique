// --- JavaScript ---

// Navigation
const header = document.querySelector('header');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fermer le menu en cliquant sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Formulaire de contact
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci pour votre message! Je vous répondrai bientôt.');
    this.reset();
});

// Remplacer les informations personnelles
// Ces valeurs pourraient être chargées depuis une base de données ou un fichier JSON
const personalInfo = {
    name: "YOUZAN",
    firstName: "BI ELVIS MOLIN",
    email: "darussonnezechiel@gmail.com",
    location: "Abidjan, Côte d'Ivoire",
    education: "Licence Professionnelle - Ecole Supérieure de Commerce d'Administration et Management ",
    experience: "5 ans d'expérience en développement front-end et design graphique"
};

// Mettre à jour les informations personnelles
document.getElementById('info-name').textContent = personalInfo.name + " " + personalInfo.firstName;
document.getElementById('info-email').textContent = personalInfo.email;
document.getElementById('info-location').textContent = personalInfo.location;
document.getElementById('info-education').textContent = personalInfo.education;
document.getElementById('info-experience').textContent = personalInfo.experience;

document.getElementById('contact-location').textContent = personalInfo.location;
document.getElementById('contact-email').textContent = personalInfo.email;

// Animation au défilement
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observer les sections à animer
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});