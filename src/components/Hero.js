import React from 'react';

const Hero = () => {
  return (
    <section id="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Développeur Web & Designer Graphique</h1>
          <p>Je crée des expériences web exceptionnelles alliant design et fonctionnalité.</p>
          <a href="#projects" className="btn">Voir mes projets</a>
        </div>
      </div>
      <div className="hero-shape"></div>
    </section>
  );
};

export default Hero;
