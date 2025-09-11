import React from 'react';

const Certificates = () => {
  return (
    <section id="certificates">
      <div className="container">
        <div className="section-title">
          <h2>Mes diplômes et certificats</h2>
        </div>
        <div className="certificates-container">
          <div className="certificate-card">
            <div className="certificate-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="certificate-info">
              <h3>Diplôme en Développement Web</h3>
              <p>Ecole Supérieure de Commerce d'Administration et de Management </p>
              <span className="certificate-desc">Formation complète en développement front-end et back-end</span>
            </div>
          </div>
          <div className="certificate-card">
            <div className="certificate-icon">
              <i className="fas fa-certificate"></i>
            </div>
            <div className="certificate-info">
              <h3>Certification React Avancé</h3>
              <p>Meta - 2023</p>
              <span className="certificate-desc">Maîtrise des concepts avancés de React et de son écosystème</span>
            </div>
          </div>
          <div className="certificate-card">
            <div className="certificate-icon">
              <i className="fas fa-palette"></i>
            </div>
            <div className="certificate-info">
              <h3>Design Graphique</h3>
              <p>Adobe Certified Professional - 2021</p>
              <span className="certificate-desc">Maîtrise des outils Adobe pour le design graphique</span>
            </div>
          </div>
          <div className="certificate-card">
            <div className="certificate-icon">
              <i className="fas fa-certificate"></i>
            </div>
            <div className="certificate-info">
              <h3>Certification Leadership & Élaboration d'un business plan</h3>
              <p>Cabinet ESCAM formation 2025</p>
              <span className="certificate-desc">Maîtrise de l'élaboration d'un business </span>
            </div>
          </div>
          <div className="certificate-card">
            <div className="certificate-icon">
              <i className="fas fa-server"></i>
            </div>
            <div className="certificate-info">
              <h3>Maintenance Informatique</h3>
              <p>Côte d'Ivoire Jeunesse au Job(CI2j) 2024</p>
              <span className="certificate-desc">Certification en maintenance et support informatique</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
