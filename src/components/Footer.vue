<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-logo">
          <span class="logo-text">Portfolio</span>
        </div>
        
        <div class="footer-links">
          <router-link 
            v-for="link in footerLinks" 
            :key="link.to" 
            :to="link.to"
          >
            {{ link.text }}
          </router-link>
        </div>
        
        <div class="social-links">
          <a 
            v-for="social in socialLinks" 
            :key="social.name" 
            :href="social.href" 
            class="social-link"
            target="_blank"
          >
            <img :src="social.icon" :alt="social.name" />
          </a>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Portfolio. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      footerLinks: [
        { to: '/', text: 'Accueil' },
        { to: '/about', text: 'À propos' },
        { to: '/services', text: 'Services' },
        { to: '/contact', text: 'Contact' }
      ],
      socialLinks: [
        { name: 'email', href: 'mailto:clementbilly04@gmail.com', icon: '/src/assets/logo/gmail-logo.svg' },
        { name: 'linkedin', href: 'https://linkedin.com/in/billy-clement/', icon: '/src/assets/logo/linkedin-logo.svg' },
        { name: 'github', href: 'https://github.com/billygrosmollets', icon: '/src/assets/logo/github-logo.svg' }
      ]
    }
  },
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
/* components/Footer.css */
.footer {
  background: transparent;
  padding: 3rem 0 1rem;
  border-top: 1px solid var(--border-light);
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 2rem;
  position: relative;
}

.footer-links {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.footer-links a {
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
}

.footer-links a::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-gradient);
  transition: width 0.3s ease;
}

.footer-links a:hover::after {
  width: 100%;
}

.footer-links a:hover {
  color: var(--accent-primary);
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid var(--border-light);
}

.social-link img {
  width: 24px;
  height: 24px;
}

.social-link:hover {
  background: var(--accent-primary);
  transform: translateY(-3px) scale(1.1);
  box-shadow: 0 10px 25px rgba(0, 212, 255, 0.3);
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  opacity: 0.7;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
  }

  .footer-links {
    justify-content: center;
  }
}

/* Animations supplémentaires */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero, .about, .services, .contact {
  animation: fadeInUp 0.8s ease-out;
}

/* Scrollbar personnalisée */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #f5576c, #f093fb);
}
</style>