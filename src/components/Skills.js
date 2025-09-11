import React from 'react';

const Skills = () => {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-title">
          <h2>Mes compétences</h2>
        </div>
        <div className="skills-container">
          <div className="skill-category">
            <h3>Développement Web</h3>
            <div className="skill-list">
              <span className="skill-item">HTML/CSS</span>
              <span className="skill-item">JavaScript</span>
              <span className="skill-item">React</span>
              <span className="skill-item">Responsive Design</span>
            </div>
          </div>
          <div className="skill-category">
            <h3>Design Graphique</h3>
            <div className="skill-list">
              <span className="skill-item">Photoshop</span>
              <span className="skill-item">Illustrator</span>
              <span className="skill-item">Figma</span>
              <span className="skill-item">Canva</span>
              <span className="skill-item">Framer</span>
            </div>
          </div>
          <div className="skill-category">
            <h3>Maintenance</h3>
            <div className="skill-list">
              <span className="skill-item">Maintenance Informatique</span>
              <span className="skill-item">Résolution de problèmes</span>
              <span className="skill-item">Support technique</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
