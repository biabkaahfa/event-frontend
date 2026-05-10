# Event Management - Interface Frontend

Une interface moderne, réactive et élégante pour la gestion d'événements, construite avec **Angular 17+** et **Angular Material**.

##  Fonctionnalités

- **Découverte d'Événements** : Exploration des événements via une grille dynamique et responsive.
- **Recherche Intelligente** : Barre de recherche en temps réel pour filtrer par titre, lieu ou description.
- **Pagination Fluide** : Navigation optimisée entre les pages d'événements.
- **Détails Riches** : Visualisation complète des informations, statistiques d'inscription et calcul de capacité en direct.
- **Système d'Inscription** : Formulaire simple avec validation instantanée et gestion automatique des événements complets.
- **Création d'Événements** : Interface intuitive avec sélection d'image locale (Drag & Drop / Explorateur) et prévisualisation.

##  Stack Technique

- **Framework** : Angular v17+ (Signals, Standalone Components)
- **Design System** : Angular Material
- **Styling** : SCSS avec approche Premium (Glassmorphism, animations fluides)
- **Gestion d'état** : Angular Signals & RxJS
- **Serveur de développement** : Vite (via Angular CLI)

##  Installation et Lancement

1. **Cloner le projet** :
   ```bash
   git clone <repository-url>
   cd event-frontend
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement** :
   ```bash
   npm start
   ```
   L'application sera disponible sur `http://localhost:4200/`.

##  Structure du Projet

- `src/app/modules/event` : Pages principales (Liste, Détail, Création).
- `src/app/services` : Logique de communication avec l'API Laravel.
- `src/app/interfaces` : Modèles de données TypeScript.
- `src/app/app.scss` : Thème global et design system.

##  Scripts Disponibles

- `npm start` : Lance le serveur de dev.
- `npm run build` : Compile l'application pour la production.
- `npm test` : Exécute les tests unitaires.

---
Développé  pour une expérience utilisateur exceptionnelle.
