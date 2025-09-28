# Portfolio Moderne - Vue.js

Ce projet a été converti de React vers Vue.js tout en conservant toutes les fonctionnalités et le design original.

## 🚀 Technologies utilisées

- **Vue.js 3** - Framework JavaScript progressif
- **Vite** - Outil de build rapide et moderne
- **CSS3** - Styling avec animations et effets visuels
- **JavaScript ES6+** - Syntaxe moderne

## 📁 Structure du projet

```
src/
├── main.js              # Point d'entrée de l'application
├── App.vue              # Composant principal
├── App.css              # Styles globaux
├── style.css            # Styles de base
└── components/          # Composants Vue.js
    ├── Navbar.vue       # Barre de navigation
    ├── Hero.vue         # Section hero
    ├── About.vue        # Section à propos
    ├── Services.vue     # Section services
    ├── Contact.vue      # Section contact
    ├── Footer.vue       # Pied de page
    └── *.css            # Fichiers CSS des composants
```

## 🛠️ Installation et développement

```bash
# Installation des dépendances
npm install

# Lancement du serveur de développement
npm run dev

# Build pour la production
npm run build

# Aperçu du build de production
npm run preview
```

## ✨ Fonctionnalités

- **Design responsive** - Adapté à tous les écrans
- **Navigation fluide** - Défilement smooth entre sections
- **Animations CSS** - Effets visuels attrayants
- **Formulaire de contact** - Interface interactive
- **Menu mobile** - Navigation optimisée mobile
- **Performance optimisée** - Build avec Vite

## 🔄 Conversion React → Vue.js

### Principales modifications apportées :

1. **Composants** : JSX → Template Vue.js
2. **État** : `useState` → `data()` 
3. **Effets** : `useEffect` → `mounted/beforeUnmount`
4. **Événements** : `onClick` → `@click`
5. **Classes conditionnelles** : `className={condition}` → `:class="[condition]"`
6. **Boucles** : `map()` → `v-for`

### Améliorations Vue.js :

- **Reactivité native** - Système de réactivité intégré
- **Syntaxe de template** - Plus lisible et maintenable
- **Computed properties** - Calculs optimisés automatiquement
- **Scoped CSS** - Styles encapsulés par composant

## 🌟 Avantages de Vue.js

- **Courbe d'apprentissage douce**
- **Performance excellente**
- **Écosystème riche**
- **Documentation de qualité**
- **Communauté active**

## 🔧 Personnalisation

Pour personnaliser le portfolio :

1. Modifiez les informations dans `src/components/`
2. Ajustez les couleurs dans les fichiers CSS
3. Remplacez les icônes et contenus selon vos besoins
4. Ajoutez de nouvelles sections si nécessaire

---

✨ **Portfolio converti avec succès de React vers Vue.js !**
