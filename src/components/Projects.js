import React from 'react';

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-title">
          <h2>Mes projets</h2>
        </div>
        <div className="projects-container">
          <div className="project-card">
            <div className="project-img">
              <img src="https://placehold.co/600x400/6c63ff/FFFFFF?text=E-commerce" alt="Projet E-commerce" />
            </div>
            <div className="project-info">
              <h3>Site E-commerce</h3>
              <p>Plateforme complète de vente en ligne avec panier, paiement et administration.</p>
              <a href="#" className="project-link">Voir le projet →</a>
            </div>
          </div>
          <div className="project-card">
            <div className="project-img">
              <img src="https://placehold.co/600x400/ff6584/FFFFFF?text=Application+Web" alt="Projet Application Web" />
            </div>
            <div className="project-info">
              <h3>Application Web</h3>
              <p>Application interactive avec React pour la gestion de tâches et projets.</p>
              <a href="#" className="project-link">Voir le projet →</a>
            </div>
          </div>
          <div className="project-card">
            <div className="project-img">
              <img src="https://placehold.co/600x400/6c63ff/FFFFFF?text=Design+UI/UX" alt="Projet Design" />
            </div>
            <div className="project-info">
              <h3>Design d'interface</h3>
              <p>Conception d'interfaces utilisateur modernes et intuitives avec Figma.</p>
              <a href="#" className="project-link">Voir le projet →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
