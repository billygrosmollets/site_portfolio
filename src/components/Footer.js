// components/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-text">Portfolio</span>
          </div>
          
          <div className="footer-links">
            <a href="#hero">Accueil</a>
            <a href="#about">À propos</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="social-links">
            <a href="#" className="social-link">
              <span>📧</span>
            </a>
            <a href="#" className="social-link">
              <span>💼</span>
            </a>
            <a href="#" className="social-link">
              <span>🐙</span>
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Portfolio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;