<template>
  <section id="contact" class="contact">
    <div class="container">
      <h2 class="section-title">Me Contacter</h2>
      
      <div class="contact-content">
        <div class="contact-info">
          <h3>Travaillons ensemble</h3>
          <p>
            Vous avez un projet en tête ? N'hésitez pas à me contacter 
            pour discuter de vos besoins et voir comment je peux vous aider.
          </p>
          
        </div>
        
        <form class="contact-form" @submit="handleSubmit">
          <div class="form-group">
            <input
              type="text"
              name="name"
              placeholder="Votre nom"
              v-model="formData.name"
              required
            />
          </div>
          
          <div class="form-group">
            <input
              type="email"
              name="email"
              placeholder="Votre email"
              v-model="formData.email"
              required
            />
          </div>
          
          <div class="form-group">
            <textarea
              name="message"
              placeholder="Votre message"
              rows="5"
              v-model="formData.message"
              required
            ></textarea>
          </div>
          
          <button type="submit" class="submit-btn">
            Envoyer le message
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      formData: {
        name: '',
        email: '',
        message: ''
      }
    }
  },
  methods: {
    handleSubmit(e) {
      e.preventDefault()
      console.log('Form submitted:', this.formData)
      alert('Message envoyé !')
      this.formData = { name: '', email: '', message: '' }
    }
  }
}
</script>

<style scoped>
/* components/Contact.css */
.contact {
  padding: 8rem 0;
  position: relative;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.contact-info h3 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--accent-primary);
}

.contact-info p {
  font-size: 1.1rem;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 2rem;
}


.contact-form {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid var(--glass-border);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 15px;
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 1rem;
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-light);
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  background: var(--bg-tertiary);
  border-color: var(--accent-primary);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-muted);
}

.submit-btn {
  width: 100%;
  padding: 1rem 2rem;
  background: var(--accent-gradient);
  color: var(--text-primary);
  border: none;
  border-radius: 15px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
}

.submit-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(0, 212, 255, 0.5);
}

@media (max-width: 768px) {
  .contact-content {
    grid-template-columns: 1fr;
  }
}
</style>