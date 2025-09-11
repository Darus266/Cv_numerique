import React, { useState } from 'react';

const Contact = ({ personalInfo }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, succeeded, failed

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      // IMPORTANT: Replace this with your own Formspree endpoint!
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID_HERE', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFormStatus('succeeded');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormStatus('failed');
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setFormStatus('failed');
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Contactez-moi</h2>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Parlons de votre projet</h3>
            <p>Je suis disponible pour discuter de vos besoins en développement web et design graphique.</p>
            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>{personalInfo.location}</span>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <span>{personalInfo.email}</span>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Sujet"
                value={formData.subject}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Votre message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit" className="btn" disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting' ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
              {formStatus === 'succeeded' && <p style={{ marginTop: '15px', color: 'green' }}>Merci pour votre message ! Je vous répondrai bientôt.</p>}
              {formStatus === 'failed' && <p style={{ marginTop: '15px', color: 'red' }}>Une erreur s'est produite. Veuillez réessayer.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
