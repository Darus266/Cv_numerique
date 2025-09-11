import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import photo from './assets/photo.jpg';

function App() {
  const personalInfo = {
    name: "YOUZAN",
    firstName: "BI ELVIS MOLIN",
    email: "darussonnezechiel@gmail.com",
    location: "Abidjan, Côte d'Ivoire",
    education: "Licence Professionnelle - Ecole Supérieure de Commerce d'Administration et Management ",
    experience: "5 ans d'expérience en développement front-end et design graphique"
  };

  // Effect for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          // We can unobserve the element after it has been animated
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      observer.observe(section);
    });

    // Cleanup function
    return () => {
      sections.forEach(section => {
        observer.unobserve(section);
      });
    };
  }, []); // Empty dependency array ensures this runs only once

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About personalInfo={personalInfo} photo={photo} />
        <Skills />
        <Projects />
        <Certificates />
        <Contact personalInfo={personalInfo} />
      </main>
      <Footer />
    </>
  )
}

export default App
