<template>
  <section id="services" class="services">
    <div class="container">
      <h2 class="section-title">Mes Projets</h2>
      
      <div class="services-grid">
        <div 
          v-for="(service, index) in services" 
          :key="index" 
          class="project-item"
        >
          <img :src="service.image" :alt="service.title" class="project-image" />
          
          <div class="project-content">
            <div class="project-header">
              <h2 class="project-title">{{ service.title }}</h2>
            </div>
            <p class="project-description">{{ service.description }}</p>
            
            <div class="tools-list">
              <div v-for="tech in service.technologies" :key="tech" class="tool-tag">
                <img v-if="getTechIcon(tech)" :src="getTechIcon(tech)" :alt="tech" />
                {{ tech }}
              </div>
            </div>
            
            <div class="project-links">
              <a :href="service.projectUrl" target="_blank" class="project-link">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
                <span>Voir le projet</span>
              </a>
              <a 
                v-if="!service.isPrivate && service.githubUrl" 
                :href="service.githubUrl" 
                target="_blank" 
                class="project-link"
              >
                <img src="/src/assets/logo/github-logo.svg" alt="GitHub" width="18" height="18" />
                <span>GitHub</span>
              </a>
              <span 
                v-else-if="service.isPrivate" 
                class="project-link disabled"
                title="Projet privé"
              >
                <img src="/src/assets/logo/github-logo.svg" alt="GitHub" width="18" height="18" />
                <span>Privé</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Services',
  data() {
    return {
      services: [
        {
          image: '/src/assets/projects/mepuls.png',
          title: 'Mepuls Expert Interface',
          description: 'Interface homme-machine pour la configuration et surveillance des systèmes Mepuls. Développé en Qt Creator 5 et C++.',
          technologies: ['Qt Creator', 'C++', 'CLion'],
          projectUrl: 'https://vlb-systemes.com/index.php/mepuls/',
          githubUrl: null, // Projet privé
          isPrivate: true
        },
        {
          image: '/src/assets/projects/tracker.jpg',
          title: 'Mobile App "Tracker"',
          description: 'Application mobile de suivi et gestion de données en temps réel. Développée avec React Native et Expo.',
          technologies: ['React Native', 'JavaScript', 'Expo'],
          projectUrl: 'https://github.com/billygrosmollets',
          githubUrl: 'https://github.com/orgs/TrackerDevTeam/repositories',
          isPrivate: false
        },
        {
          image: '/src/assets/projects/portfolio.png',
          title: 'Portfolio Web',
          description: 'Site web portfolio développé en HTML, CSS et JavaScript pour présenter mes compétences et projets.',
          technologies: ['HTML', 'CSS', 'JavaScript'],
          projectUrl: 'https://github.com/billygrosmollets',
          githubUrl: 'https://github.com/billygrosmollets',
          isPrivate: false
        }
      ]
    }
  },
  methods: {
    getTechIcon(tech) {
      const iconMap = {
        'Qt Creator': '/src/assets/logo/qt-logo.svg',
        'C++': '/src/assets/logo/cpp-logo.svg',
        'CLion': '/src/assets/logo/clion-logo.svg',
        'React Native': '/src/assets/logo/react-logo.svg',
        'JavaScript': '/src/assets/logo/javascript-logo.svg',
        'HTML': '/src/assets/logo/html-logo.svg',
        'CSS': '/src/assets/logo/css-logo.svg',
        'Expo': '/src/assets/logo/expo-go-logo.svg'
      }
      return iconMap[tech] || null
    }
  }
}
</script>

<style scoped>
.services {
  padding: 8rem 0;
  position: relative;
}

.services-grid {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.project-item {
  display: flex;
  flex-direction: row;
  gap: 4rem;
  padding: 4rem 0;
  border-bottom: 1px solid var(--border-light);
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.project-item:last-child {
  border-bottom: none;
}

.project-item.reverse {
  flex-direction: row-reverse;
}

.project-image {
  width: 600px;
  height: 300px;
  border-radius: 15px;
  object-fit: cover;
  transition: all 0.3s ease;
}

.project-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  color: var(--text-primary);
}

.project-header {
  margin-bottom: 1rem;
}

.project-title {
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
  color: var(--text-primary);
  font-family: var(--font-primary);
}

.project-description {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  color: var(--text-secondary);
}

.tools-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1.5rem 0;
}

.tool-tag {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--glass-bg);
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
  border: 1px solid var(--border-light);
  transition: all 0.3s ease;
}

/* .tool-tag:hover {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent-primary);
} */

.tool-tag img {
  width: 20px;
  height: 20px;
}

.project-links {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: var(--glass-bg);
  color: var(--text-primary);
  text-decoration: none;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  border: 2px solid var(--accent-primary);
}

.project-link:hover {
  background: var(--accent-primary);
  color: var(--bg-primary);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 212, 255, 0.3);
}

.project-link.disabled {
  background: var(--glass-bg);
  color: var(--text-muted);
  border-color: var(--border-light);
  cursor: not-allowed;
  opacity: 0.6;
}

.project-link.disabled:hover {
  background: var(--glass-bg);
  color: var(--text-muted);
  transform: none;
  box-shadow: none;
}

.project-link svg,
.project-link img {
  width: 18px;
  height: 18px;
}

/* Responsive */
@media (max-width: 1024px) {
  .project-item {
    gap: 3rem;
    padding: 3rem 0;
  }
  
  .project-image {
    width: 400px;
    height: 240px;
  }
}

@media (max-width: 768px) {
  .project-item {
    flex-direction: column !important;
    gap: 2rem;
    padding: 3rem 0;
  }
  
  .project-image {
    width: 100%;
    height: 250px;
  }
  
  .project-title {
    font-size: 1.5rem;
  }
  
  .project-links {
    justify-content: center;
  }
}
</style>