import React from 'react';

const About = ({ personalInfo, photo }) => {
  return (
    <section id="about">
      <div className="container">
        <div className="section-title">
          <h2>À propos de moi</h2>
        </div>
        <div className="about-content">
          <div className="about-img">
            <img src={photo} alt="YOUZAN - Développeur web" />
          </div>
          <div className="about-text">
            <h3>Qui suis-je ?</h3>
            <p>Je suis un développeur web passionné avec des compétences en design graphique. J'aime créer des interfaces utilisateur attrayantes et fonctionnelles qui offrent une expérience exceptionnelle.</p>
            <p>Mon expertise couvre à la fois le développement front-end et le design, me permettant de créer des projets complets et cohérents.</p>

            <div className="info-list">
              <div className="info-item">
                <strong>Nom :</strong>
                <span>{personalInfo.name} {personalInfo.firstName}</span>
              </div>
              <div className="info-item">
                <strong>Email :</strong>
                <span>{personalInfo.email}</span>
              </div>
              <div className="info-item">
                <strong>Localisation :</strong>
                <span>{personalInfo.location}</span>
              </div>
              <div className="info-item">
                <strong>Formation :</strong>
                <span>{personalInfo.education}</span>
              </div>
              <div className="info-item">
                <strong>Expérience :</strong>
                <span>{personalInfo.experience}</span>
              </div>
            </div>

            <a href="#contact" className="btn" style={{marginTop: '20px'}}>Me contacter</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
