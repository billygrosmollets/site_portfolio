<template>
  <nav :class="['navbar', { 'scrolled': isScrolled }]">
    <div class="container">
      <div class="nav-container">
      <div class="nav-logo">
        <span class="logo-text">CB</span>
      </div>
      
      <ul class="nav-menu">
        <li><router-link to="/" :class="{ 'active': $route.name === 'Home' }">Accueil</router-link></li>
        <li><router-link to="/about" :class="{ 'active': $route.name === 'About' }">À propos</router-link></li>
        <li><router-link to="/services" :class="{ 'active': $route.name === 'Services' }">Services</router-link></li>
        <li><router-link to="/contact" :class="{ 'active': $route.name === 'Contact' }">Contact</router-link></li>
      </ul>
      
      <div class="theme-toggle" @click="toggleTheme">
        <svg v-if="isDark" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
        <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
          <path d="M5 3v4"/>
          <path d="M19 17v4"/>
          <path d="M3 5h4"/>
          <path d="M17 19h4"/>
        </svg>
      </div>
    </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      isScrolled: false,
      isDark: true
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 50
    },
    toggleTheme() {
      this.isDark = !this.isDark
      document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light')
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

[data-theme="light"] .navbar {
  background: rgba(255, 255, 255, 0.8);
}

.navbar.scrolled {
  background: rgba(10, 10, 10, 0.95);
  backdrop-filter: blur(25px);
  border-bottom: 1px solid var(--border-light);
}

[data-theme="light"] .navbar.scrolled {
  background: rgba(255, 255, 255, 0.95);
}

.nav-container {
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

.nav-menu a {
  color: var(--text-secondary);
  font-family: var(--font-primary);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  padding: 0.8rem 1.5rem;
  transition: all 0.3s ease;
  position: relative;
  text-decoration: none;
  display: block;
}

.nav-menu a::after {
  content: '';
  position: absolute;
  bottom: 7px;
  left: 1.5rem;
  width: 0;
  height: 2px;
  background: var(--accent-gradient);
  transition: width 0.3s ease;
}

.nav-menu a:hover::after,
.nav-menu a.active::after {
  width: calc(100% - 3rem);
}

.nav-menu a:hover {
  color: var(--accent-primary);
}

.nav-menu a.active {
  color: var(--accent-primary);
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--glass-bg);
  border: 1px solid var(--border-light);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  color: var(--text-secondary);
}

.theme-toggle:hover {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  transform: scale(1.1);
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
  
  .nav-menu a {
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
  
  .theme-toggle {
    position: absolute;
    top: 1rem;
    right: 1rem;
  }
}
</style>