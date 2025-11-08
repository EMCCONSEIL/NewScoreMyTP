# 🛡️ TiersGuard

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-2.1.0-green.svg)](CHANGELOG.md)
[![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> **Plateforme Due Diligence & Gestion des Risques Tiers**
> 
> Application web professionnelle pour identifier, évaluer et maîtriser les risques liés aux tiers (fournisseurs, prestataires, mandataires, professions réglementées, etc.)

---

## 📸 Aperçu

```
┌────────────────────────────────────────────────────────────────┐
│  TiersGuard - Dashboard                                   [≡]  │
├────────────────────────────────────────────────────────────────┤
│ 📊 Tableau de bord     🗺️ Cartographie     ⭐ Évaluations    │
│                                                                 │
│  📈 8 Tiers | 24 Cotations | 2 Alertes | 5 Événements        │
│                                                                 │
│  [Graphique Distribution Scores]  [Graphique Tiers/Famille]   │
│                                                                 │
│  🗺️ Cartographie des Risques par Famille                      │
│  ├─ Matrice de risques colorée                                │
│  ├─ Top 5 familles à risque                                   │
│  └─ Filtres dynamiques                                        │
│                                                                 │
│  ⚙️ Paramétrage (NOUVEAU v2.1.0)                              │
│  ├─ Interface grille unifiée                                  │
│  ├─ 4 templates pré-configurés                                │
│  └─ Guides de notation intégrés                               │
└────────────────────────────────────────────────────────────────┘
```

---

## ✨ Fonctionnalités Principales

### 🎯 Version 2.1.0 (Nouvelle)
- ⚙️ **Interface Grille de Paramétrage** : Configuration complète en une page
- 📋 **Templates Experts** : 4 configurations pré-définies (37 critères)
- 📝 **Guides de Notation** : Justifications détaillées pour chaque score (0-3)
- ⚖️ **Validation Auto** : Vérification temps réel des poids (total = 100%)

### 🗺️ Cartographie des Risques
- Matrice de risques par famille de tiers
- Top 5 familles critiques
- Répartition par criticité
- Filtres dynamiques

### 📊 Gestion Complète
- **8 tables** de données interconnectées
- **18 familles** de tiers spécialisées
- **12 types** de risques (anticorruption, cyber, fournisseur...)
- **11 types** d'événements (due diligence, audits...)

### 🎨 Interface Professionnelle
- Design moderne avec Tailwind CSS
- Visualisations Chart.js
- Responsive et intuitive
- Code couleur pour les niveaux de risque

---

## 🚀 Démarrage Rapide

### Installation (30 secondes)

```bash
# Cloner le repository
git clone https://github.com/[votre-username]/tiersguard.git

# Aller dans le dossier
cd tiersguard

# Ouvrir dans votre navigateur
# Double-cliquez sur index.html
# OU utilisez un serveur local
python -m http.server 8000
# Ouvrez http://localhost:8000
```

### Première Utilisation (2 minutes)

1. **Initialiser les données** : Cliquez sur le bouton violet "🔧 Initialiser Données Demo" en bas à droite
2. **Recharger** : Appuyez sur F5
3. **Explorer** : Naviguez entre les sections via le menu latéral

### Tester la Nouvelle Fonctionnalité v2.1.0 (3 minutes)

```bash
Menu > Paramétrage
→ Sélectionnez "Risque anticorruption" + "Mandataires"
→ Cliquez "Charger Template"
→ Explorez les critères et guides de notation
→ Vérifiez le badge "Total: 100%"
→ Cliquez "Sauvegarder Tout"
✅ Configuration prête !
```

---

## 📚 Documentation

| Document | Description | Durée |
|----------|-------------|-------|
| [START-HERE.md](START-HERE.md) | Point d'entrée | 2 min |
| [QUICK-START.md](QUICK-START.md) | Démarrage rapide | 5 min |
| [PARAMETRAGE-GUIDE.md](PARAMETRAGE-GUIDE.md) | Grille paramétrage (v2.1.0) | 20 min |
| [INSTRUCTIONS.md](INSTRUCTIONS.md) | Guide utilisateur complet | 15 min |
| [README.md](README.md) | Documentation de référence | 30 min |
| [DOCS-INDEX.md](DOCS-INDEX.md) | Index complet | - |
| [CHANGELOG.md](CHANGELOG.md) | Historique des versions | 10 min |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Guide de contribution | 15 min |

---

## 🎯 Cas d'Usage

### Pour Responsables Conformité
- Centraliser les informations de tous les tiers
- Évaluer les risques anticorruption (Loi Sapin II)
- Suivre les obligations LCB-FT
- Gérer le devoir de vigilance (ESG)

### Pour Directions Achats
- Évaluer les risques fournisseurs
- Cartographier les familles critiques
- Planifier les due diligence
- Monitorer les réévaluations

### Pour RSSI
- Évaluer les risques cyber des prestataires
- Vérifier les certifications (ISO 27001, SOC2)
- Contrôler la conformité RGPD
- Auditer les plans de continuité

---

## 🛠️ Stack Technique

### Frontend
- **HTML5** : Structure sémantique
- **CSS3 / Tailwind CSS** : Design moderne et responsive
- **JavaScript ES6+** : Logique applicative modulaire

### Librairies
- **Chart.js** : Visualisations de données
- **Font Awesome** : Icônes
- **Google Fonts (Poppins)** : Typographie

### API
- **RESTful Table API** : Gestion des données (GET, POST, PUT, DELETE)

### Données
- 8 tables interconnectées
- Format JSON
- Système de pagination
- Soft delete

---

## 📦 Structure du Projet

```
tiersguard/
├── index.html                      # Interface principale (26KB)
├── js/
│   ├── config.js                  # Configuration métier (6KB)
│   ├── criteres-templates.js      # Templates critères (30KB) 🆕
│   ├── parametrage-grid.js        # Interface grille (25KB) 🆕
│   ├── app.js                     # Logique principale (22KB)
│   ├── modals.js                  # Formulaires (32KB)
│   ├── cartographie.js            # Visualisations (16KB)
│   ├── init-data.js               # Données demo (5KB)
│   └── debug-cartographie.js      # Debug (1KB)
├── docs/
│   ├── README.md                  # Documentation principale
│   ├── START-HERE.md              # Point d'entrée
│   ├── QUICK-START.md             # Démarrage rapide
│   ├── PARAMETRAGE-GUIDE.md       # Guide paramétrage 🆕
│   ├── INSTRUCTIONS.md            # Guide utilisateur
│   ├── DOCS-INDEX.md              # Index documentation
│   ├── CHANGELOG.md               # Historique
│   ├── NOUVEAUTES-v2.1.md         # Nouveautés v2.1 🆕
│   ├── RELEASE-NOTES.md           # Notes version 🆕
│   ├── PROJECT-STRUCTURE.md       # Architecture
│   └── ARCHITECTURE.md            # Documentation technique
├── .gitignore
├── .gitattributes
├── LICENSE                        # MIT License
├── CONTRIBUTING.md                # Guide contribution
└── README-GITHUB.md               # Ce fichier
```

---

## 🎯 Templates Disponibles (v2.1.0)

### 1. Risque Anticorruption × Mandataires
- 5 critères, 10 sous-critères
- Focus : Éthique, conformité, formation, bénéficiaires effectifs

### 2. Risque Anticorruption × Professionnels Immobilier
- 2 critères, 6 sous-critères
- Focus : LCB-FT, transparence transactions

### 3. Risque Cyber × Prestataires Services
- 5 critères, 11 sous-critères
- Focus : Sécurité IT, certifications, RGPD, continuité

### 4. Risque Fournisseur × Fournisseurs
- 5 critères, 10 sous-critères
- Focus : Fiabilité financière, qualité, livraison, RSE

---

## 📊 Statistiques

- **137 KB** de code JavaScript (7 modules)
- **8 tables** de données relationnelles
- **18 familles** de tiers
- **12 types** de risques
- **4 templates** experts
- **37 critères** pré-définis
- **56 KB** de documentation (11 fichiers)

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour :
- Signaler des bugs
- Proposer des fonctionnalités
- Améliorer la documentation
- Soumettre des Pull Requests

### Idées de Contribution
- ✅ Créer de nouveaux templates (ex: Risque juridique × Clients)
- ✅ Implémenter le scoring automatique
- ✅ Ajouter l'export/import de configurations
- ✅ Développer des tests automatisés
- ✅ Améliorer l'UI/UX

---

## 📜 License

Ce projet est sous licence [MIT](LICENSE) - voir le fichier LICENSE pour plus de détails.

---

## 🌟 Roadmap

### Version 2.2.0 (Planifié)
- [ ] Templates additionnels (8+ combinaisons)
- [ ] Scoring automatique basé sur critères pondérés
- [ ] Export/Import de configurations JSON

### Version 2.3.0 (Planifié)
- [ ] Versioning des configurations
- [ ] Statistiques d'utilisation des critères
- [ ] Rapports PDF automatiques

### Version 3.0.0 (Futur)
- [ ] Authentification SSO
- [ ] Notifications email
- [ ] Intégrations API externes (SIRENE, sanctions...)
- [ ] Application mobile

---

## 💬 Support

- 📖 Consultez la [documentation](README.md)
- 🐛 Signalez un bug via [Issues](https://github.com/[votre-username]/tiersguard/issues)
- 💡 Proposez une feature via [Issues](https://github.com/[votre-username]/tiersguard/issues)
- ❓ Posez une question via [Discussions](https://github.com/[votre-username]/tiersguard/discussions)

---

## 🏆 Remerciements

- **Tailwind CSS** pour le framework CSS
- **Chart.js** pour les visualisations
- **Font Awesome** pour les icônes
- La communauté open source

---

## 🔗 Liens Utiles

- 📚 [Documentation Complète](README.md)
- 🚀 [Guide Démarrage Rapide](QUICK-START.md)
- 🆕 [Nouveautés v2.1.0](NOUVEAUTES-v2.1.md)
- 📝 [Notes de Version](RELEASE-NOTES.md)
- 🤝 [Guide de Contribution](CONTRIBUTING.md)
- 📋 [Changelog](CHANGELOG.md)

---

## 📱 Captures d'Écran

### Dashboard
![Dashboard](https://via.placeholder.com/800x400?text=Dashboard+TiersGuard)

### Cartographie des Risques
![Cartographie](https://via.placeholder.com/800x400?text=Cartographie+Risques)

### Interface Grille Paramétrage (v2.1.0)
![Paramétrage](https://via.placeholder.com/800x400?text=Grille+Param%C3%A9trage)

---

**🛡️ TiersGuard - Protégez votre entreprise en maîtrisant vos risques tiers**

*Développé avec ❤️ pour une gestion professionnelle de la conformité*

---

<div align="center">

⭐ **Si ce projet vous est utile, n'hésitez pas à lui donner une étoile !** ⭐

[⬆ Retour en haut](#-tiersguard)

</div>
