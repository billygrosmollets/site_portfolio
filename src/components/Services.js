// components/Services.js
import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '🌐',
      title: 'Développement Web',
      description: 'Création de sites web modernes et responsives avec les dernières technologies'
    },
    {
      icon: '📱',
      title: 'Applications Mobile',
      description: 'Développement d\'applications mobiles performantes et intuitives'
    },
    {
      icon: '🎨',
      title: 'Design UI/UX',
      description: 'Conception d\'interfaces utilisateur élégantes et ergonomiques'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Mes Services</h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-overlay"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
