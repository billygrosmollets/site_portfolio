// components/About.js
import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">À propos de moi</h2>
            <p className="about-description">
              Passionné par le développement web depuis plusieurs années, je me spécialise 
              dans la création d'interfaces utilisateur modernes et intuitives. Mon approche 
              combine créativité et performance technique pour offrir des expériences 
              utilisateur exceptionnelles.
            </p>
            
            <div className="skills-grid">
              <div className="skill-item">
                <div className="skill-icon">⚛️</div>
                <span>React</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon">🎨</div>
                <span>CSS3</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon">⚡</div>
                <span>JavaScript</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon">🚀</div>
                <span>Node.js</span>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="profile-card">
              <div className="profile-image">
                <div className="image-placeholder">👨‍💻</div>
              </div>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projets</span>
                </div>
                <div className="stat">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Années</span>
                </div>
                <div className="stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Passion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;