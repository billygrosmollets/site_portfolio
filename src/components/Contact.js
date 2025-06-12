// components/Contact.js
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Ici vous pourriez ajouter la logique d'envoi
    alert('Message envoyé !');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Me Contacter</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Travaillons ensemble</h3>
            <p>
              Vous avez un projet en tête ? N'hésitez pas à me contacter 
              pour discuter de vos besoins et voir comment je peux vous aider.
            </p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <span className="method-icon">📧</span>
                <span>contact@portfolio.com</span>
              </div>
              <div className="contact-method">
                <span className="method-icon">📱</span>
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="contact-method">
                <span className="method-icon">📍</span>
                <span>Paris, France</span>
              </div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Votre message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn">
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;