import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Portfolio</h3>
            <p>Développeur Web & Designer Graphique créant des expériences numériques exceptionnelles.</p>
          </div>
          <div className="footer-section">
            <h3>Liens</h3>
            <div className="footer-links">
              <a href="#hero">Accueil</a>
              <a href="#about">À propos</a>
              <a href="#skills">Compétences</a>
              <a href="#projects">Projets</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Réseaux sociaux</h3>
            <div className="social-links">
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
              <a href="#"><i className="fab fa-github"></i></a>
              <a href="#"><i className="fab fa-behance"></i></a>
              <a href="#"><i className="fab fa-dribbble"></i></a>
            </div>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
