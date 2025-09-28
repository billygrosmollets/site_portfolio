<template>
  <section id="about" class="about">
    <div class="container">
      <div class="about-content">
        <div class="about-text">
          <h2 class="section-title">À propos de moi</h2>
          <p class="about-description">
            Développeur spécialisé en systèmes informatiques, algorithmes et structures de données, 
            avec deux années d'expérience en informatique et deux ans d'études en anglais. 
            Actuellement en formation au sein du réseau 42 pour obtenir un Master en Architecture 
            Numérique IT. Le codage et la résolution de problèmes sont mes passions !
          </p>
          
          <div class="skills-grid">
            <div v-for="skill in skills" :key="skill.name" class="skill-item">
              <img :src="skill.icon" :alt="skill.name" class="skill-icon" />
              <span>{{ skill.name }}</span>
            </div>
          </div>
        </div>
        
        <div class="about-visual">
          <div class="profile-card">
            <div class="profile-image">
              <div class="image-placeholder">👨‍💻</div>
            </div>
            <div class="profile-stats">
              <div v-for="stat in stats" :key="stat.label" class="stat">
                <span class="stat-number">{{ stat.number }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      skills: [
        { icon: '/src/assets/logo/cpp-logo.svg', name: 'C++' },
        { icon: '/src/assets/logo/c-logo.svg', name: 'C' },
        { icon: '/src/assets/logo/qt-logo.svg', name: 'Qt Creator' },
        { icon: '/src/assets/logo/clion-logo.svg', name: 'CLion' },
        { icon: '/src/assets/logo/javascript-logo.svg', name: 'JavaScript' },
        { icon: '/src/assets/logo/html-logo.svg', name: 'HTML' },
        { icon: '/src/assets/logo/css-logo.svg', name: 'CSS' }
      ],
      stats: [
        { number: '8+', label: 'Années' },
        { number: '42', label: 'Network' },
        { number: '100%', label: 'Passion' }
      ]
    }
  }
}
</script>

<style scoped>
/* components/About.css */
.about {
  padding: 8rem 0;
  position: relative;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

.about-description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border: 1px solid var(--glass-border);
  transition: all 0.3s ease;
}

.skill-item:hover {
  transform: translateY(-5px);
  background: var(--bg-card);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.2);
}

.skill-icon {
  width: 32px;
  height: 32px;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
}

.profile-card {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border-radius: 25px;
  padding: 2rem;
  border: 1px solid var(--glass-border);
  text-align: center;
  transition: all 0.3s ease;
}

.profile-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 60px rgba(0, 212, 255, 0.1);
}

.profile-image {
  margin-bottom: 2rem;
}

.image-placeholder {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: var(--accent-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  margin: 0 auto;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.profile-stats {
  display: flex;
  justify-content: space-around;
  gap: 1rem;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--accent-primary);
}

.stat-label {
  font-size: 0.9rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
  }

  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>