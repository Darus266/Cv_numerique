import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup function to remove the event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // Empty dependency array means this effect runs once on mount

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={isScrolled ? 'scrolled' : ''}>
      <div className="container">
        <nav>
          <a href="#" className="logo">Portfolio</a>
          <ul className={isMenuOpen ? 'nav_links active' : 'nav_links'}>
            <li><a href="#hero" onClick={closeMenu}> Accueil </a> </li>
            <li><a href="#about" onClick={closeMenu}> À propos </a> </li>
            <li><a href="#skills" onClick={closeMenu}> Compétences </a> </li>
            <li><a href="#projects" onClick={closeMenu}> Projets </a> </li>
            <li><a href="#contact" onClick={closeMenu}> Contact </a> </li>
          </ul>
          <div className="hamburger" onClick={toggleMenu}>
            <i className="fas fa-bars"></i>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
