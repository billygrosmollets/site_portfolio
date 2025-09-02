<template>
  <nav :class="['navbar', { 'scrolled': isScrolled }]">
    <div class="nav-container">
      <div class="nav-logo">
        <span class="logo-text">CB</span>
      </div>
      
      <ul class="nav-menu">
        <li><button @click="scrollToSection('hero')" :class="{ 'active': activeSection === 'hero' }">Accueil</button></li>
        <li><button @click="scrollToSection('about')" :class="{ 'active': activeSection === 'about' }">À propos</button></li>
        <li><button @click="scrollToSection('services')" :class="{ 'active': activeSection === 'services' }">Services</button></li>
        <li><button @click="scrollToSection('contact')" :class="{ 'active': activeSection === 'contact' }">Contact</button></li>
      </ul>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      isScrolled: false,
      activeSection: 'hero'
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.updateActiveSection()
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 50
      this.updateActiveSection()
    },
    updateActiveSection() {
      const sections = ['hero', 'about', 'services', 'contact']
      const scrollPosition = window.scrollY + 100
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            this.activeSection = section
            break
          }
        }
      }
    },
    scrollToSection(sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  padding: 1rem 0;
  transition: all 0.3s ease;
  backdrop-filter: blur(20px);
  background: rgba(10, 10, 10, 0.8);
}

.navbar.scrolled {
  background: rgba(10, 10, 10, 0.95);
  backdrop-filter: blur(25px);
  border-bottom: 1px solid var(--border-light);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--accent-primary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.logo-text:hover {
  transform: scale(1.05);
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 0;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.nav-menu button {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-family: var(--font-primary);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  padding: 0.8rem 1.5rem;
  transition: all 0.3s ease;
  position: relative;
}

.nav-menu button:hover {
  color: var(--text-primary);
}

.nav-menu button.active {
  color: var(--text-primary);
}

.nav-menu button.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 2px;
  background: var(--accent-primary);
  border-radius: 1px;
}

@media (max-width: 768px) {
  .nav-container {
    justify-content: center;
    flex-direction: column;
    gap: 1rem;
  }
  
  .nav-menu {
    position: static;
    transform: none;
    gap: 0.5rem;
  }
  
  .nav-menu button {
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
}
</style>