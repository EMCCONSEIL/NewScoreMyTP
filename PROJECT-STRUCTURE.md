# 📁 Structure du Projet TiersGuard

## 🗂️ Arborescence Complète

```
tiersguard/
│
├── 📄 index.html                    (26KB) - Interface principale
│
├── 📁 js/                           - Scripts JavaScript
│   ├── config.js                    (6KB)  - Configuration métier centralisée
│   ├── app.js                       (22KB) - Logique applicative principale
│   ├── modals.js                    (31KB) - Gestion des formulaires/modals
│   ├── cartographie.js              (16KB) - Module cartographie des risques
│   ├── init-data.js                 (5KB)  - Script initialisation données demo
│   └── debug-cartographie.js        (1KB)  - Utilitaires de débogage
│
├── 📚 Documentation/
│   ├── README.md                    (14KB) - Documentation complète
│   ├── INSTRUCTIONS.md              (5KB)  - Guide utilisateur
│   ├── QUICK-START.md               (5KB)  - Démarrage ultra-rapide
│   ├── CHANGELOG.md                 (6KB)  - Historique des versions
│   └── PROJECT-STRUCTURE.md         - Ce fichier
│
└── 🌐 CDN (Externe)/
    ├── Tailwind CSS                 - Framework CSS
    ├── Chart.js                     - Graphiques
    ├── Font Awesome                 - Icônes
    └── Google Fonts (Poppins)       - Typographie
```

---

## 📄 Fichiers Principaux

### index.html (26KB)
**Rôle** : Interface utilisateur complète

**Contenu** :
- Structure HTML5 sémantique
- 7 sections principales (dashboard, tiers, cartographie, etc.)
- Modals (formulaires)
- Styles CSS inline (Tailwind config)
- Chargement des scripts

**Sections** :
```html
1. Dashboard          → Statistiques + graphiques
2. Tiers              → Liste + formulaire création
3. Cartographie       → Module visualisation risques ⭐
4. Évaluations        → Liste cotations + filtres
5. Événements         → Historique événements
6. Utilisateurs       → Gestion accès
7. Paramétrage        → Configuration critères
```

---

## 📁 Scripts JavaScript

### js/config.js (6KB)
**Rôle** : Configuration métier centralisée

**Contenu** :
```javascript
APP_CONFIG = {
    FAMILLES_TIERS: [...]      // 18 catégories
    TYPES_RISQUES: [...]       // 12 types
    TYPES_EVENEMENTS: [...]    // 11 types
    NIVEAUX_CRITICITE: [...]   // 4 niveaux
    SCORES_RISQUE: [...]       // Mapping 0-3
    STATUTS_TIERS: [...]       // 6 statuts
    CRITERES_ANTICORRUPTION    // Listes de critères
    CRITERES_CYBER
    ZONES_RISQUE
    PERIODICITE_REEVALUATION
    SEUILS_ALERTE
}

APP_HELPERS = {
    getScoreColor()            // Couleur selon score
    getScoreLabel()            // Label selon score
    isCotationObsolete()       // Vérif expiration
    calculateGlobalRisk()      // Risque global tiers
    formatDate()               // Format FR
    getCriticite()             // Niveau criticité
}
```

**Usage** :
- Centralisation des valeurs métier
- Réutilisé dans tous les formulaires
- Facilite la maintenance
- Permet l'internationalisation future

### js/app.js (22KB)
**Rôle** : Logique applicative principale

**Fonctions clés** :
```javascript
// Initialisation
- loadAllData()                // Chargement API
- renderAllSections()          // Rendu initial

// Navigation
- showSection()                // Changement section
- updateDashboard()            // MAJ dashboard

// Rendus
- renderTiers()                // Liste tiers
- renderEvenements()           // Liste événements
- renderCotations()            // Liste cotations
- renderUtilisateurs()         // Liste users
- renderCriteres()             // Liste critères

// Graphiques Dashboard
- updateScoresChart()          // Distribution scores
- updateFamilyChart()          // Tiers par famille
- renderRecentCotations()      // Top 10

// Actions CRUD
- deleteTier()
- deleteEvent()
- deleteCotation()
- deleteUser()
- deleteCritere()

// Utilitaires
- viewTier()                   // Vue détaillée
```

### js/modals.js (31KB)
**Rôle** : Gestion des formulaires et modals

**Modals** :
```javascript
1. openTiersModal()            // Créer tiers
   - 10 champs obligatoires
   - Utilise APP_CONFIG pour dropdowns
   
2. openEventModal()            // Créer événement
   - Sélection tiers
   - Type depuis APP_CONFIG
   
3. openCotationModal()         // Créer cotation
   - Sélection tiers
   - 12 types risques
   - Score 0-3
   
4. openUserModal()             // Créer utilisateur
   - Civilité, nom, prénom, email
   - 3 checkboxes permissions
   
5. openCritereModal()          // Créer critère
   - Risque + famille
   - Nom + poids + commentaire
   
6. openTierDetailModal()       // Vue détaillée tiers
   - 3 onglets
   - Signalétique / Parties / Cotations
```

**Gestion** :
- Soumission formulaires (POST API)
- Validation données
- Fermeture modals
- Rafraîchissement après création

### js/cartographie.js (16KB) ⭐
**Rôle** : Module cartographie des risques

**Fonctions principales** :
```javascript
// Orchestration
- renderCartographie()          // Rendu complet

// Filtres
- populateCartographieFilters() // Dropdowns

// Visualisations
- renderRiskMatrix()            // Matrice empilée
  → Chart.js bar stacked
  → Par famille + score

- renderTopRiskFamilies()       // Top 5 risques
  → Calcul moyennes
  → Tri décroissant
  → Cards avec badges

- renderCriticalityChart()      // Doughnut criticité
  → Chart.js doughnut
  → 5 niveaux

- renderCartographieDetail()    // Détail familles
  → Liste expandable
  → Compteurs par score
  → Navigation tiers

// Navigation
- viewFamilleDetail()           // Filtrer tiers
```

**Algorithmes** :
```javascript
// Calcul moyenne famille
familleRisks = {}
cotations.forEach(c => {
    famille = getTierFamille(c.tiers_id)
    familleRisks[famille].total += c.score
    familleRisks[famille].count++
})
avg = total / count

// Calcul criticité globale
tierCotations = cotations.filter(tiers_id)
globalRisk = Math.min(...tierCotations.map(c => c.score))
```

### js/init-data.js (5KB)
**Rôle** : Initialisation données de démonstration

**Processus** :
```javascript
1. Charger tiers existants (GET /tables/tiers)
2. Pour chaque tiers:
   - Si Fournisseur/Prestataire → Cotation "Fournisseur"
   - Si Prestataire/Infogérance → Cotation "Cybersécurité"
   - 1 sur 2 → Cotation "RSE"
3. Créer cotations (POST /tables/cotations)
4. Afficher confirmation
5. Demander rechargement page
```

**Déclenchement** :
- Bouton flottant en bas à droite
- Ajouté automatiquement au DOM
- Style CSS inline
- Une seule fois par session recommandé

### js/debug-cartographie.js (1KB)
**Rôle** : Utilitaires de débogage

**Outils** :
```javascript
- Log état global (state)
- Vérification éléments DOM
- Test renderCartographie()
- Affichage erreurs console
```

---

## 📚 Documentation

### README.md (14KB)
**Sections** :
1. Vue d'ensemble & objectifs métier
2. Fonctionnalités principales (détaillées)
3. Design & technologies
4. Architecture des données (8 tables)
5. Démarrage rapide
6. Guide d'utilisation (workflows)
7. API RESTful (endpoints + exemples)
8. Fonctionnalités avancées
9. Points forts
10. Évolutions futures
11. Structure projet
12. Contexte & cas d'usage

### INSTRUCTIONS.md (5KB)
**Guide pratique** :
- Démarrage rapide
- Initialisation données
- Exploration sections
- Workflow type
- Dépannage problèmes courants
- État actuel des données
- Fonctionnalités avancées
- Support

### QUICK-START.md (5KB)
**Démarrage ultra-rapide** :
- 3 étapes visuelles
- Interface annotée
- Cas d'usage rapides
- Raccourcis clavier
- Résolution problèmes
- Comprendre scores
- Checklist lancement

### CHANGELOG.md (6KB)
**Historique** :
- Version 2.0.0 (actuelle)
- Changements majeurs
- Nouveautés cartographie
- Corrections
- Migration données
- Roadmap

### PROJECT-STRUCTURE.md
**Ce fichier** :
- Arborescence complète
- Description chaque fichier
- Rôles et responsabilités
- Interdépendances

---

## 🔄 Flux de Données

### Au Chargement
```
1. index.html chargé
2. Scripts chargés (config → app → modals → cartographie → init)
3. DOMContentLoaded déclenché
4. loadAllData() appelé
   ├─ GET /tables/tiers
   ├─ GET /tables/relations
   ├─ GET /tables/parties_prenantes
   ├─ GET /tables/evenements
   ├─ GET /tables/criteres
   ├─ GET /tables/sous_criteres
   ├─ GET /tables/cotations
   └─ GET /tables/utilisateurs
5. state global rempli
6. renderAllSections() appelé
7. updateDashboard() appelé
8. Bouton init-data ajouté au DOM
```

### Création Tiers
```
1. Click "Nouveau Tiers"
2. openTiersModal() appelé
3. Formulaire affiché (valeurs APP_CONFIG)
4. Submit
5. POST /tables/tiers
6. loadAllData()
7. renderTiers()
8. updateDashboard()
9. Modal fermé
```

### Navigation Cartographie
```
1. Click "Cartographie Risques"
2. showSection('cartographie') appelé
3. renderCartographie() appelé
   ├─ populateCartographieFilters()
   ├─ renderRiskMatrix()        → Chart.js
   ├─ renderTopRiskFamilies()   → HTML
   ├─ renderCriticalityChart()  → Chart.js
   └─ renderCartographieDetail() → HTML
4. Filtres écoutent changes
5. Change filtre → renderCartographie()
```

---

## 🔗 Interdépendances

### Hiérarchie de Chargement
```
config.js           (pas de dépendances)
  ↓
app.js              (utilise APP_CONFIG)
  ↓
modals.js           (utilise APP_CONFIG, state)
  ↓
cartographie.js     (utilise APP_CONFIG, state, APP_HELPERS)
  ↓
init-data.js        (utilise state, fetch API)
```

### Variables Globales
```javascript
// Définies dans app.js
state = {
    tiers: [],
    relations: [],
    parties_prenantes: [],
    evenements: [],
    criteres: [],
    sous_criteres: [],
    cotations: [],
    utilisateurs: [],
    currentTier: null,
    currentUser: {}
}

// Définies dans config.js
APP_CONFIG = { ... }
APP_HELPERS = { ... }

// Définies dans cartographie.js
window.riskMatrixChart
window.criticalityChart
```

---

## 📦 Dépendances Externes (CDN)

### CSS
- **Tailwind CSS** : https://cdn.tailwindcss.com
- **Font Awesome 6.4.0** : https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css
- **Google Fonts (Poppins)** : https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800

### JavaScript
- **Chart.js** : https://cdn.jsdelivr.net/npm/chart.js

**Note** : Connexion internet requise pour le premier chargement

---

## 📊 Statistiques Projet

### Code
- **Total lignes** : ~2,600 lignes
- **JavaScript** : ~1,900 lignes (73%)
- **HTML** : ~500 lignes (19%)
- **Documentation** : ~1,200 lignes (MD)

### Fichiers
- **6 fichiers JS** (81KB)
- **1 fichier HTML** (26KB)
- **5 fichiers MD** (37KB)
- **Total** : 144KB

### Fonctionnalités
- **8 tables** de données
- **6 modules** principaux
- **18 familles** de tiers
- **12 types** de risques
- **5 graphiques** Chart.js
- **6 modals** de formulaires

---

## 🛠️ Développement

### Ajouter une Nouvelle Famille
```javascript
// 1. Modifier config.js
APP_CONFIG.FAMILLES_TIERS.push('Nouvelle Famille')

// 2. Recharger l'application
// Les dropdowns seront automatiquement mis à jour
```

### Ajouter un Nouveau Type de Risque
```javascript
// 1. Modifier config.js
APP_CONFIG.TYPES_RISQUES.push('Nouveau Risque')

// 2. Ajouter critères associés (optionnel)
APP_CONFIG.CRITERES_NOUVEAU = [...]

// 3. Recharger
```

### Ajouter une Nouvelle Section
```javascript
// 1. Ajouter HTML dans index.html
<div id="nouvelle-section" class="section">...</div>

// 2. Ajouter lien sidebar
<a onclick="showSection('nouvelle')">Nouvelle</a>

// 3. Créer fonction render dans app.js
function renderNouvelle() { ... }

// 4. Ajouter case dans showSection()
case 'nouvelle': renderNouvelle(); break;
```

---

**📁 Structure claire pour une maintenance facilitée**
