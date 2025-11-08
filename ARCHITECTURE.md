# 🏗️ Architecture TiersGuard

## 📊 Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                       🌐 NAVIGATEUR WEB                         │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    index.html (26KB)                      │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  Interface Utilisateur (HTML + Tailwind CSS)       │  │  │
│  │  │  • Navigation Sidebar                              │  │  │
│  │  │  • 7 Sections Principales                          │  │  │
│  │  │  • Modals de Formulaires                           │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │             Scripts JavaScript (81KB)                     │  │
│  │                                                           │  │
│  │  ┌─────────────┐  ┌──────────────┐  ┌─────────────────┐  │  │
│  │  │  config.js  │  │   app.js     │  │   modals.js     │  │  │
│  │  │    (6KB)    │  │   (22KB)     │  │    (31KB)       │  │  │
│  │  │             │  │              │  │                 │  │  │
│  │  │ • Familles  │  │ • Navigation │  │ • Formulaires  │  │  │
│  │  │ • Risques   │  │ • CRUD       │  │ • Validation   │  │  │
│  │  │ • Helpers   │  │ • Graphiques │  │ • Submission   │  │  │
│  │  └─────────────┘  └──────────────┘  └─────────────────┘  │  │
│  │                                                           │  │
│  │  ┌──────────────────┐  ┌─────────────────────────────┐   │  │
│  │  │ cartographie.js  │  │     init-data.js            │   │  │
│  │  │     (16KB)       │  │        (5KB)                │   │  │
│  │  │                  │  │                             │   │  │
│  │  │ • Matrice       │  │ • Script initialisation     │   │  │
│  │  │ • Top 5         │  │ • Génération cotations      │   │  │
│  │  │ • Graphiques    │  │ • Bouton flottant           │   │  │
│  │  └──────────────────┘  └─────────────────────────────┘   │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              ↕                                  │
│                        REST API Calls                           │
│                    (GET, POST, PUT, DELETE)                     │
└─────────────────────────────────────────────────────────────────┘
                               ↕
┌─────────────────────────────────────────────────────────────────┐
│                      📡 API REST TABLE                          │
│                                                                 │
│  Endpoints:                                                     │
│  • GET    /tables/{table}           → Liste                    │
│  • GET    /tables/{table}/{id}      → Détail                   │
│  • POST   /tables/{table}           → Créer                    │
│  • PUT    /tables/{table}/{id}      → Modifier                 │
│  • PATCH  /tables/{table}/{id}      → Modifier partiel         │
│  • DELETE /tables/{table}/{id}      → Supprimer                │
└─────────────────────────────────────────────────────────────────┘
                               ↕
┌─────────────────────────────────────────────────────────────────┐
│                    💾 BASE DE DONNÉES                           │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────────────┐   │
│  │   tiers     │  │  relations  │  │ parties_prenantes     │   │
│  │   (25 ch)   │  │   (9 ch)    │  │      (6 ch)           │   │
│  └─────────────┘  └─────────────┘  └───────────────────────┘   │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────────────┐   │
│  │ evenements  │  │  criteres   │  │   sous_criteres       │   │
│  │   (5 ch)    │  │   (6 ch)    │  │      (5 ch)           │   │
│  └─────────────┘  └─────────────┘  └───────────────────────┘   │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐                              │
│  │  cotations  │  │utilisateurs │                              │
│  │   (9 ch)    │  │   (8 ch)    │                              │
│  └─────────────┘  └─────────────┘                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flux de Données Principaux

### 1. Chargement Initial

```
Navigateur
    │
    ├─→ Charge index.html
    │       │
    │       ├─→ Charge config.js
    │       ├─→ Charge app.js
    │       ├─→ Charge modals.js
    │       ├─→ Charge cartographie.js
    │       └─→ Charge init-data.js
    │
    ├─→ DOMContentLoaded événement
    │       │
    │       └─→ app.js::loadAllData()
    │               │
    │               ├─→ GET /tables/tiers
    │               ├─→ GET /tables/relations
    │               ├─→ GET /tables/parties_prenantes
    │               ├─→ GET /tables/evenements
    │               ├─→ GET /tables/criteres
    │               ├─→ GET /tables/sous_criteres
    │               ├─→ GET /tables/cotations
    │               └─→ GET /tables/utilisateurs
    │
    └─→ state global rempli
            │
            ├─→ renderAllSections()
            ├─→ updateDashboard()
            └─→ Interface prête ✅
```

### 2. Création d'un Tiers

```
Utilisateur
    │
    ├─→ Clic "Nouveau Tiers"
    │       │
    │       └─→ modals.js::openTiersModal()
    │               │
    │               ├─→ Génère formulaire HTML
    │               ├─→ Populate avec APP_CONFIG
    │               └─→ Affiche modal
    │
    ├─→ Remplit formulaire
    │
    ├─→ Submit formulaire
    │       │
    │       └─→ modals.js::EventListener('submit')
    │               │
    │               ├─→ Validation données
    │               ├─→ POST /tables/tiers
    │               │       │
    │               │       └─→ API crée record
    │               │               │
    │               │               └─→ Retourne record avec ID ✅
    │               │
    │               ├─→ loadAllData() (refresh)
    │               ├─→ renderTiers()
    │               ├─→ updateDashboard()
    │               └─→ closeModal()
    │
    └─→ Tiers visible dans liste ✅
```

### 3. Navigation Cartographie

```
Utilisateur
    │
    ├─→ Clic "Cartographie Risques"
    │       │
    │       └─→ app.js::showSection('cartographie')
    │               │
    │               ├─→ Masque toutes sections
    │               ├─→ Affiche section cartographie
    │               ├─→ Update titre page
    │               └─→ Appelle renderCartographie()
    │
    └─→ cartographie.js::renderCartographie()
            │
            ├─→ populateCartographieFilters()
            │       └─→ Remplit dropdowns depuis APP_CONFIG
            │
            ├─→ renderRiskMatrix()
            │       │
            │       ├─→ Calcule data par famille/score
            │       ├─→ Génère Chart.js (bar stacked)
            │       └─→ Affiche graphique ✅
            │
            ├─→ renderTopRiskFamilies()
            │       │
            │       ├─→ Calcule moyennes par famille
            │       ├─→ Trie par risque décroissant
            │       └─→ Génère HTML top 5 ✅
            │
            ├─→ renderCriticalityChart()
            │       │
            │       ├─→ Calcule distribution criticité
            │       ├─→ Génère Chart.js (doughnut)
            │       └─→ Affiche graphique ✅
            │
            └─→ renderCartographieDetail()
                    │
                    ├─→ Groupe tiers par famille
                    ├─→ Calcule stats par famille
                    └─→ Génère HTML détail ✅
```

---

## 🎯 Composants Clés

### config.js - Configuration Métier

```javascript
┌─────────────────────────────────┐
│       APP_CONFIG Object         │
├─────────────────────────────────┤
│                                 │
│  📋 FAMILLES_TIERS [18]        │
│  ⚠️  TYPES_RISQUES [12]         │
│  📅 TYPES_EVENEMENTS [11]       │
│  🎯 NIVEAUX_CRITICITE [4]       │
│  📊 SCORES_RISQUE [4]           │
│  ✅ STATUTS_TIERS [6]           │
│                                 │
│  📖 CRITERES_ANTICORRUPTION     │
│  🔒 CRITERES_CYBER              │
│  🌍 ZONES_RISQUE                │
│  ⏰ PERIODICITE_REEVALUATION    │
│  🚨 SEUILS_ALERTE               │
│                                 │
└─────────────────────────────────┘
           │
           ├─→ Utilisé par modals.js
           ├─→ Utilisé par cartographie.js
           └─→ Utilisé par app.js

┌─────────────────────────────────┐
│      APP_HELPERS Object         │
├─────────────────────────────────┤
│                                 │
│  🎨 getScoreColor(score)        │
│  📝 getScoreLabel(score)        │
│  ⏰ isCotationObsolete(date)    │
│  📊 calculateGlobalRisk([...])  │
│  📅 formatDate(dateString)      │
│  🎯 getCriticite(score)         │
│                                 │
└─────────────────────────────────┘
```

### app.js - Orchestrateur Principal

```javascript
┌──────────────────────────────────────┐
│          Global State                │
├──────────────────────────────────────┤
│  state = {                           │
│    tiers: [],                        │
│    relations: [],                    │
│    parties_prenantes: [],            │
│    evenements: [],                   │
│    criteres: [],                     │
│    sous_criteres: [],                │
│    cotations: [],                    │
│    utilisateurs: [],                 │
│    currentTier: null,                │
│    currentUser: {}                   │
│  }                                   │
└──────────────────────────────────────┘
           │
           ├─→ Rempli par loadAllData()
           ├─→ Utilisé par tous les renders
           └─→ Accessible globalement

┌──────────────────────────────────────┐
│      Fonctions Principales           │
├──────────────────────────────────────┤
│                                      │
│  🔄 loadAllData()                   │
│     → Charge toutes tables          │
│                                      │
│  🎯 showSection(name)               │
│     → Navigation entre sections     │
│                                      │
│  📊 updateDashboard()               │
│     → MAJ statistiques + graphiques │
│                                      │
│  🖼️  renderTiers()                  │
│  🖼️  renderEvenements()             │
│  🖼️  renderCotations()              │
│  🖼️  renderUtilisateurs()           │
│  🖼️  renderCriteres()               │
│     → Génèrent HTML des sections    │
│                                      │
│  🗑️  deleteTier(id)                 │
│  🗑️  deleteEvent(id)                │
│  🗑️  deleteCotation(id)             │
│  🗑️  deleteUser(id)                 │
│  🗑️  deleteCritere(id)              │
│     → Suppriment via API            │
│                                      │
└──────────────────────────────────────┘
```

### cartographie.js - Module Visualisation

```javascript
┌──────────────────────────────────────────┐
│     Fonctions Cartographie               │
├──────────────────────────────────────────┤
│                                          │
│  🗺️  renderCartographie()               │
│      → Orchestration complète           │
│                                          │
│  🎚️  populateCartographieFilters()      │
│      → Remplit dropdowns filtres        │
│                                          │
│  📊 renderRiskMatrix()                  │
│      ├─ Calcule data par famille        │
│      ├─ Génère Chart.js (bar stacked)   │
│      └─ 4 datasets (scores 0-3)         │
│                                          │
│  🏆 renderTopRiskFamilies()             │
│      ├─ Calcule moyennes                │
│      ├─ Trie par risque                 │
│      └─ Génère top 5 HTML               │
│                                          │
│  🍩 renderCriticalityChart()            │
│      ├─ Distribution par criticité      │
│      └─ Chart.js (doughnut)             │
│                                          │
│  📋 renderCartographieDetail()          │
│      ├─ Groupe par famille              │
│      ├─ Stats détaillées                │
│      └─ HTML expandable                 │
│                                          │
│  🔗 viewFamilleDetail(famille)          │
│      ├─ Navigation vers Tiers           │
│      └─ Filtre par famille              │
│                                          │
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│         Graphiques Chart.js              │
├──────────────────────────────────────────┤
│                                          │
│  window.riskMatrixChart                 │
│    Type: bar (stacked)                  │
│    Data: Familles × Scores              │
│    Colors: Rouge/Orange/Jaune/Vert      │
│                                          │
│  window.criticalityChart                │
│    Type: doughnut                       │
│    Data: 5 niveaux criticité            │
│    Colors: Rouge/Orange/Jaune/Vert/Gris │
│                                          │
└──────────────────────────────────────────┘
```

---

## 📦 Modèle de Données

### Relations Entre Tables

```
┌─────────────┐
│    tiers    │────┐
│   (25 ch)   │    │ 1:N
└─────────────┘    ├──→ ┌──────────────────┐
       │           │    │   cotations      │
       │ 1:N       │    │     (9 ch)       │
       │           │    └──────────────────┘
       │           │
       ├───────────┘
       │
       │ 1:N
       ├──→ ┌────────────────────────┐
       │    │    evenements          │
       │    │      (5 ch)            │
       │    └────────────────────────┘
       │
       │ 1:N
       ├──→ ┌────────────────────────┐
       │    │  parties_prenantes     │
       │    │       (6 ch)           │
       │    └────────────────────────┘
       │
       │ 1:1
       └──→ ┌────────────────────────┐
            │     relations          │
            │       (9 ch)           │
            └────────────────────────┘

┌─────────────┐
│  criteres   │────┐
│   (6 ch)    │    │ 1:N
└─────────────┘    ├──→ ┌──────────────────┐
                   │    │  sous_criteres   │
                   │    │     (5 ch)       │
                   └────└──────────────────┘

┌─────────────┐
│utilisateurs │ (Indépendant)
│   (8 ch)    │
└─────────────┘
```

---

## 🔐 Sécurité & Permissions

```
┌───────────────────────────────────────┐
│         Utilisateur                   │
├───────────────────────────────────────┤
│                                       │
│  ✅ est_admin                         │
│     → Accès complet                  │
│                                       │
│  ⚙️  peut_parametrer                  │
│     → Gestion critères               │
│                                       │
│  📝 peut_coter                        │
│     → Création cotations             │
│                                       │
└───────────────────────────────────────┘
```

---

## 🌐 Dépendances Externes (CDN)

```
┌─────────────────────────────────────────┐
│             INTERNET                    │
│                                         │
│  📦 Tailwind CSS                        │
│     cdn.tailwindcss.com                 │
│     → Framework CSS utility-first       │
│                                         │
│  📊 Chart.js                            │
│     cdn.jsdelivr.net/npm/chart.js       │
│     → Bibliothèque graphiques           │
│                                         │
│  🎨 Font Awesome 6.4.0                  │
│     cdn.jsdelivr.net/.../all.min.css    │
│     → Icônes vectorielles               │
│                                         │
│  🔤 Google Fonts (Poppins)              │
│     fonts.googleapis.com                │
│     → Typographie moderne               │
│                                         │
└─────────────────────────────────────────┘
```

---

**🏗️ Architecture modulaire pour une maintenance facilitée**
