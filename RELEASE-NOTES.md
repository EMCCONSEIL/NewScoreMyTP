# 📢 Notes de Version TiersGuard

## Version 2.1.0 (8 Janvier 2025)

### 🎯 En Bref
Interface grille de paramétrage + Templates experts + Guides de notation intégrés

### ✨ Nouveautés

#### 1. Interface Grille Unifiée
- Tous les critères et sous-critères dans une seule page
- Édition en ligne sans popups multiples
- Validation temps réel des poids (total = 100%)

#### 2. Templates Pré-configurés
- **4 templates experts** prêts à l'emploi
- 37 critères et sous-critères pré-définis
- Basés sur les meilleures pratiques métier

#### 3. Guides de Notation
- Justifications détaillées pour chaque score (0-3)
- Standardisation des évaluations
- Cohérence inter-évaluateurs garantie

### 📦 Templates Disponibles

| Risque | Famille | Critères | Sous-critères |
|--------|---------|----------|---------------|
| Anticorruption | Mandataires | 5 | 10 |
| Anticorruption | Professionnels immobilier | 2 | 6 |
| Cyber | Prestataires services | 5 | 11 |
| Fournisseur | Fournisseurs | 5 | 10 |

### 🚀 Démarrage Rapide

1. Menu > **Paramétrage**
2. Sélectionnez risque + famille (ex: "Risque anticorruption" + "Mandataires")
3. Cliquez **"Charger Template"**
4. (Optionnel) Modifiez selon vos besoins
5. Vérifiez badge = **"Total: 100%"**
6. Cliquez **"Sauvegarder Tout"**

✅ Configuration prête en **3 minutes** !

### 📚 Documentation

- **Guide complet** : [PARAMETRAGE-GUIDE.md](PARAMETRAGE-GUIDE.md) (20 min)
- **Nouveautés détaillées** : [NOUVEAUTES-v2.1.md](NOUVEAUTES-v2.1.md) (10 min)
- **Historique complet** : [CHANGELOG.md](CHANGELOG.md)

### 🔧 Modifications Techniques

**Nouveaux fichiers** :
- `js/criteres-templates.js` (30KB) - Configurations expertes
- `js/parametrage-grid.js` (25KB) - Interface grille
- `PARAMETRAGE-GUIDE.md` (11KB) - Guide utilisateur
- `NOUVEAUTES-v2.1.md` (14KB) - Détails nouveautés

**Fichiers modifiés** :
- `index.html` - Ajout scripts
- `js/app.js` - Routage mis à jour
- `README.md` - Section Paramétrage enrichie
- `DOCS-INDEX.md` - Nouveau guide référencé
- `START-HERE.md` - Intégration nouveautés

### ⚡ Bénéfices Utilisateur

| Avant | Maintenant |
|-------|------------|
| Config en 15 min | Config en 3 min |
| 1 critère par popup | Tous visibles en grille |
| Pas de guide | Guides détaillés |
| Calcul manuel 100% | Validation auto |
| Création depuis zéro | Templates experts |

### 🎨 Interface

**Nouveau banner** : Aide contextuelle en haut de la page Paramétrage  
**Badge coloré** : Vert (100%), Orange (<100%), Rouge (>100%)  
**Code couleur scores** : Rouge (0), Orange (1), Jaune (2), Vert (3)  
**Sections collapsibles** : Guides de notation développables

### 🐛 Corrections

- Sauvegarde des sous-critères avec référence parent (critere_id)
- Parsing JSON pour guide_notation lors du chargement
- Validation poids avant sauvegarde

### 📊 Statistiques

- **8 tables** de données
- **18 familles** de tiers
- **12 types** de risques
- **137 KB** de code JavaScript (+62KB vs v2.0.0)
- **4 templates** experts
- **37 critères** pré-définis

### 🔮 Évolutions Futures Suggérées

- Templates additionnels (8+ combinaisons)
- Export/Import de configurations
- Scoring automatique basé sur critères pondérés
- Versioning des configurations
- Statistiques d'utilisation des critères

---

## Version 2.0.0 (7 Janvier 2025)

### 🎯 En Bref
Adaptation métier Due Diligence + Cartographie des risques

### ✨ Nouveautés Principales
- **18 familles** de tiers spécialisées
- **12 types** de risques conformité
- **Module cartographie** avec matrice et filtres
- **11 types** d'événements prédéfinis
- **Données demo** avec bouton d'initialisation

---

**🛡️ TiersGuard - Protégez votre entreprise en maîtrisant vos risques tiers**

*Documentation complète : [README.md](README.md)*
