// components/Hero.js
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="title-line">Créateur</span>
            <span className="title-line">Numérique</span>
          </h1>
          <p className="hero-subtitle">
            Développeur passionné spécialisé dans la création d'expériences web modernes et innovantes
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Voir mes projets</button>
            <button className="btn-secondary">Me contacter</button>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-card">
            <div className="card-content">
              <div className="code-snippet">
                <div className="code-line">
                  <span className="code-keyword">const</span>
                  <span className="code-text"> developer = </span>
                </div>
                <div className="code-line">
                  <span className="code-property">  name:</span>
                  <span className="code-string"> "Portfolio"</span>
                </div>
                <div className="code-line">
                  <span className="code-property">  skills:</span>
                  <span className="code-text"> ["React", "CSS"]</span>
                </div>
                <div className="code-line">
                  <span className="code-text"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;