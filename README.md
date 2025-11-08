# 🛡️ ScoreMyTP - Plateforme Due Diligence & Gestion des Risques Tiers

## 📋 Vue d'ensemble

**ScoreMyTP** est une plateforme web complète de **Due Diligence** et de gestion des risques liés aux tiers (fournisseurs, prestataires, partenaires, mandataires, professions réglementées, etc.). Cette application permet aux entreprises d'**identifier**, de **connaître** et de **maîtriser les risques** associés à leurs tiers, notamment en matière d'**anticorruption**, de **cybersécurité**, de **conformité** et de **gestion opérationnelle**.

## ⚡ Démarrage Rapide

### 🚀 En 3 Étapes
1. **Ouvrez** `index.html` dans votre navigateur
2. **Cliquez** sur le bouton flottant "🔧 Initialiser Données Demo" (bas droite)
3. **Rechargez** la page (F5) et explorez !

📖 **Guides disponibles** :
- 📖 `DOCS-INDEX.md` - Index complet de la documentation
- ⚡ `QUICK-START.md` - Démarrage ultra-rapide (5 min)
- 📋 `INSTRUCTIONS.md` - Guide utilisateur complet
- 📁 `PROJECT-STRUCTURE.md` - Architecture technique
- 📝 `CHANGELOG.md` - Historique des versions

## 📑 Table des Matières

- [Vue d'ensemble](#-vue-densemble)
- [Démarrage Rapide](#-démarrage-rapide)
- [Objectifs Métier](#-objectifs-métier)
- [Fonctionnalités Principales](#-fonctionnalités-principales)
  - [Tableau de Bord](#-tableau-de-bord-exécutif)
  - [Cartographie des Risques](#️-cartographie-des-risques)
  - [Gestion des Tiers](#-gestion-complète-des-tiers)
  - [Évaluation des Risques](#-système-dévaluation-des-risques)
  - [Gestion des Événements](#-gestion-des-événements)
  - [Utilisateurs & Permissions](#-gestion-des-utilisateurs--permissions)
  - [Paramétrage](#️-paramétrage-des-critères-due-diligence)
- [Design & Interface](#-design--interface)
- [Architecture des Données](#️-architecture-des-données)
- [Démarrage & Installation](#-démarrage-rapide)
- [Guide d'Utilisation](#-guide-dutilisation)
- [API RESTful](#-api-restful)
- [Fonctionnalités Avancées](#-fonctionnalités-avancées)
- [Points Forts](#-points-forts-de-lapplication)
- [Évolutions Futures](#-évolutions-possibles)
- [Structure du Projet](#-structure-du-projet)
- [Contexte & Cas d'Usage](#-contexte--cas-dusage)

### 🎯 Objectifs Métier

- ✅ **Cartographier les risques** par famille de tiers
- ✅ **Évaluer et suivre** les risques anticorruption, cyber, fournisseur, ESG...
- ✅ **Assurer la conformité** réglementaire (LCB-FT, Sapin II, RGPD...)
- ✅ **Maintenir une vue d'ensemble** de tous les tiers et leurs risques
- ✅ **Prendre des décisions éclairées** sur les relations d'affaires
- ✅ **Documenter** les processus de due diligence

## ✨ Fonctionnalités Principales

### 📊 Tableau de Bord Exécutif
- **Indicateurs clés de performance (KPI)** :
  - Nombre total de tiers enregistrés
  - Nombre d'évaluations réalisées
  - Alertes automatiques (cotations expirées > 12 mois)
  - Événements du mois en cours
- **Visualisations dynamiques** :
  - Distribution des scores de risque
  - Répartition des tiers par famille
- **Cotations récentes** : Top 10 des dernières évaluations

### 🗺️ Cartographie des Risques
**Module central de visualisation des risques par famille de tiers**

- **Matrice de risques** : Vue globale des risques par famille et par niveau
- **Top 5 familles à risque élevé** : Identification rapide des zones critiques
- **Répartition par criticité** : Distribution Critique/Élevé/Moyen/Faible
- **Détail par famille** : Statistiques détaillées de chaque famille
- **Filtres dynamiques** :
  - Par famille de tiers
  - Par type de risque
- **Navigation facilitée** : Accès direct aux tiers d'une famille

### 🏢 Gestion Complète des Tiers

**🆕 Interface Know Your Supplier (KYS) Enrichie** :

Formulaire exhaustif organisé en **5 onglets** pour une identification complète des tiers :

#### 📋 Onglet 1 : Identité
- SIRET / ID Fiscal
- Nom / Raison Sociale
- Nom Commercial
- Code NACE / APE
- N° TVA Intracommunautaire
- Famille Principale
- Statut
- Date de Création

#### 🏛️ Onglet 2 : Structure Juridique
- Personne Juridique (Morale/Physique)
- Forme Juridique
- Capital Social
- Société Mère / Groupe
- Cotation Bourse
- **Bénéficiaires Effectifs Ultimes (UBO)** : Identification des personnes détenant >25% ou contrôle effectif
- **Dirigeants Clés** : Nom, fonction, date de nomination

#### 💰 Onglet 3 : Financier
- Chiffre d'Affaires Annuel
- Effectif
- Notation Financière (AAA à D)
- Score Altman Z (risque de faillite)
- Montant Assurance RC Pro
- Date Expiration Assurance
- Principaux Clients / Marchés

#### 🛡️ Onglet 4 : Conformité
- **Certifications et Labels** : ISO 9001, ISO 27001, SOC2, ISO 14001...
- **Screening Sanctions** : OFAC, ONU, UE (aucune alerte à alerte élevée)
- **PPE (Personne Politiquement Exposée)** : Direct, Indirect, ou Non
- **Antécédents Judiciaires / Litiges** : Condamnations, procédures, amendes
- **Notation ESG** : A+ à E
- **Indice Corruption** : Score Transparency International (0-100)
- **Conformité RGPD** : Conforme, Partiellement conforme, Non conforme

#### 📍 Onglet 5 : Contact & Activité
- Adresse Siège Social
- Ville, Code Postal, Pays
- **Risque Géographique Pays** : Faible à Critique
- **Pays d'Activité / Implantations** : Liste des zones géographiques
- Email, Téléphone, Site Web
- **Description Activité** : Nature précise des produits/services
- **Notes / Remarques** : Historique de relation, informations complémentaires

**Fonctionnalités KYS** :
- ✅ **Vue détaillée en lecture** : Consultation complète des informations tiers
- ✅ **Édition complète** : Modification de tous les attributs
- ✅ **Navigation par onglets** : Organisation claire des informations
- ✅ **Indicateurs visuels** : Alertes UBO, antécédents judiciaires, notes
- ✅ **Score global** : Affichage de la note moyenne des évaluations

#### Familles de Tiers (18 catégories)
1. **Mandataires**
2. **Professionnels de l'immobilier**
3. **Professions réglementées**
4. **Avocats**
5. **Notaires**
6. **Experts-comptables**
7. **Fournisseurs**
8. **Sous-traitants**
9. **Prestataires de services**
10. **Clients**
11. **Distributeurs**
12. **Agents commerciaux**
13. **Consultants**
14. **Partenaires technologiques**
15. **Établissements financiers**
16. **Organismes publics**
17. **Associations**
18. **Autres**

#### Informations Tiers (45+ attributs KYS)
- **Identification** : SIRET, nom commercial, code NACE, N° TVA
- **Structure juridique** : Forme, capital, société mère, cotation, UBO, dirigeants
- **Financier** : CA, effectif, notation financière, score Altman Z, assurance RC
- **Conformité** : Certifications, screening sanctions, statut PPE, antécédents judiciaires, ESG, RGPD
- **Géographie** : Adresse, risque pays, pays d'activité/implantations
- **Contact** : Email, téléphone, site web, description activité, notes

#### Vue Détaillée par Tiers
- 📋 **Signalétique** : Toutes les informations légales et administratives
- 👥 **Parties prenantes** : Liste des contacts et acteurs clés
- ⭐ **Historique des évaluations** : Toutes les cotations réalisées

### ⭐ Système d'Évaluation des Risques

**🆕 Double Workflow d'Évaluation** :

#### Option 1 : Évaluation Détaillée (Recommandée)
- **Workflow en 2 étapes** :
  1. **Sélection** : Choisir le tiers + type de risque + famille
  2. **Évaluation critère par critère** : Score (0-3) + justification pour chaque critère
- **Calcul automatique** : Score global pondéré basé sur les poids configurés
- **Guides de notation intégrés** : Aide contextuelle pour chaque score
- **Traçabilité complète** : Détail de chaque évaluation sauvegardé
- **Gestion des cas** : Si aucun paramétrage n'existe, proposition de bascule vers évaluation simple

#### Option 2 : Évaluation Simple (Fallback)
- Score global unique (0-3) avec raison générale
- Utilisée si pas de configuration de critères

### ⭐ Types de Risques et Niveaux

#### 12 Types de Risques
1. **Risque anticorruption** 🚫
2. **Risque fournisseur** 📦
3. **Risque cyber** 💻
4. **Risque de conformité** ⚖️
5. **Risque financier** 💰
6. **Risque de réputation** 📰
7. **Risque opérationnel** ⚙️
8. **Risque juridique** 📜
9. **Risque ESG** (Environnemental, Social, Gouvernance) 🌱
10. **Risque de blanchiment** 💵
11. **Risque de fraude** ⚠️
12. **Risque géopolitique** 🌍

#### 4 Niveaux de Scores
- 🔴 **0 - Risque critique** : Action immédiate requise
- 🟠 **1 - Risque élevé** : Surveillance renforcée
- 🟡 **2 - Risque modéré** : Surveillance standard
- 🟢 **3 - Risque faible** : Surveillance allégée

#### Cotation Multi-critères
- Évaluation par type de risque
- Évaluation par famille de tiers
- Raisons détaillées de chaque cotation
- Commentaires et observations
- Traçabilité complète (date, utilisateur)

### 📅 Gestion des Événements

**🆕 Dashboard Événements Enrichi** :
- 📊 **Vue d'ensemble** : Statistiques complètes (total, mois en cours, à venir)
- 🔔 **Alertes de réévaluation** : Identification automatique des tiers nécessitant une nouvelle évaluation
- 🎯 **Navigation directe** : Accès rapide aux tiers à réévaluer
- ⚠️ **Niveaux d'urgence** :
  - **Critique** (rouge) : > 2 ans sans évaluation
  - **Élevée** (orange) : > 1 an sans évaluation  
  - **Moyenne** (jaune) : > 11 mois sans évaluation
- 📈 **Visualisation Chart.js** : Distribution des types d'événements
- ⚡ **Actions rapides** : Boutons "Voir Tiers" et "Réévaluer"

**11 Types d'événements** :
- Due Diligence initiale
- Réévaluation annuelle
- Audit de conformité
- Incident signalé
- Changement de statut
- Modification contractuelle
- Alerte réglementaire
- Mise à jour documentation
- Visite sur site
- Renouvellement contrat
- Fin de relation

### 👥 Gestion des Utilisateurs & Permissions

**3 Niveaux de droits** :
- ✅ **Administrateur** : Accès complet à toutes les fonctions
- ⚙️ **Peut paramétrer** : Configuration des critères d'évaluation
- 📝 **Peut coter** : Réalisation des évaluations de risques

### ⚙️ Paramétrage des Critères Due Diligence

**🆕 Nouvelle Interface de Paramétrage en Grille** :
- ✨ **Saisie unifiée** : Tous les critères et sous-critères dans une seule vue
- 📋 **Templates pré-configurés** : Configurations expertes prêtes à l'emploi
- 📝 **Guides de notation intégrés** : Aide contextuelle pour justifier chaque score (0-3)
- 🎯 **Édition en ligne** : Modification directe sans popups multiples
- ⚖️ **Validation automatique** : Vérification que les poids totalisent 100%

**Configuration flexible** :
- Définition de critères par type de risque
- Définition de critères par famille de tiers
- Pondération (poids) des critères
- Commentaires et instructions détaillés
- Guide de notation pour chaque score (0-3)
- Hiérarchie critères/sous-critères avec poids relatifs

**Templates disponibles** (10 configurations) :

#### 1️⃣ Risque cyber (2 variantes)
- **Prestataires de services** : 5 critères, 15 sous-critères (ISO 27001, MFA, PCA/PRA)
- **Fournisseurs** : 4 critères, 11 sous-critères

#### 2️⃣ Risque anticorruption (3 variantes)
- **Mandataires** : 5 critères, 14 sous-critères (UBO, CPI, TRACFIN, Sapin II)
- **Professionnels immobilier** : 2 critères, 6 sous-critères
- **Fournisseurs** : 4 critères, 11 sous-critères

#### 3️⃣ Risque fournisseur (2 variantes)
- **Fournisseurs** : 5 critères, 15 sous-critères (Notation Banque de France, ISO 9001)
- **Sous-traitants** : 4 critères, 12 sous-critères

#### 4️⃣ Risque ESG/RSE (3 variantes)
- **Fournisseurs** : 4 critères, 11 sous-critères (ISO 14001, OIT, bilan carbone)
- **Sous-traitants** : 4 critères, 11 sous-critères
- **Prestataires de services** : 4 critères, 12 sous-critères

**Exemples de critères anticorruption avec guides** :
- **Éthique et intégrité** (poids: 25%)
  - 0: Aucun document, absence totale de politique
  - 1: Documents existants mais non appliqués
  - 2: Politique formalisée et diffusée
  - 3: Politique robuste avec formation et contrôles
- **Programme de conformité** (poids: 30%)
  - 0: Pas de programme anticorruption
  - 1: Programme minimal, non structuré
  - 2: Programme structuré mais sans audit
  - 3: Programme complet avec audits réguliers

**Exemples de critères cyber** :
- Politique de sécurité IT
- Certifications (ISO 27001, SOC2...)
- Conformité RGPD
- Plan de continuité

## 🎨 Design & Interface

### Caractéristiques
- **Design professionnel** : Palette bleu marine corporate
- **Interface intuitive** : Navigation latérale avec 6 sections
- **Responsive** : Adapté à tous les écrans
- **Code couleur** : Visualisation immédiate des niveaux de risque
- **Animations fluides** : Expérience utilisateur premium

### Technologies
- **HTML5** + **CSS3/Tailwind CSS**
- **JavaScript ES6+** modulaire
- **Chart.js** pour les visualisations
- **Font Awesome** pour les icônes
- **Google Fonts (Poppins)**

## 🗄️ Architecture des Données

### 8 Tables Interconnectées

#### 1. `tiers` (25 champs)
Base de données complète des tiers avec identification, classification, informations légales, coordonnées, implantation géographique.

#### 2. `relations` (9 champs)
Relations d'affaires : dates, volume d'affaire, types de relations, familles secondaires.

#### 3. `parties_prenantes` (6 champs)
Contacts et acteurs : dirigeants, associés, contacts commerciaux/techniques.

#### 4. `evenements` (5 champs)
Historique des événements : due diligence, audits, incidents, modifications.

#### 5. `criteres` (6 champs)
Critères d'évaluation par risque et famille : nom, poids, commentaires.

#### 6. `sous_criteres` (5 champs)
Sous-critères détaillés pour affiner les évaluations.

#### 7. `cotations` (9 champs)
Évaluations des risques : type, score, raison, détails, traçabilité.

#### 8. `utilisateurs` (8 champs)
Gestion des accès : permissions, profils, droits.

## 🚀 Démarrage Rapide

### Lancement
1. Ouvrez `index.html` dans votre navigateur
2. L'application charge automatiquement
3. Naviguez entre les sections via le menu latéral

### Sections Principales
- 🏠 **Tableau de bord** : KPI et vue d'ensemble
- 🏢 **Tiers** : Gestion des tiers
- 🗺️ **Cartographie Risques** : Visualisation globale
- ⭐ **Évaluations** : Cotations et due diligence
- 📅 **Événements** : Historique
- 👥 **Utilisateurs** : Gestion des accès
- ⚙️ **Paramétrage** : Configuration des critères

## 📖 Guide d'Utilisation

### Workflow Type : Due Diligence d'un Nouveau Tiers

#### Étape 1 : Enregistrement du Tiers
1. Cliquez sur **"Tiers"** > **"Nouveau Tiers"**
2. Remplissez les informations obligatoires :
   - SIRET
   - Nom
   - Famille (ex: "Mandataires", "Professionnels de l'immobilier")
   - Statut (ex: "En attente de validation")
3. Ajoutez les informations complémentaires
4. Cliquez sur **"Créer le tiers"**

#### Étape 2 : Due Diligence Initiale
1. Allez dans **"Événements"** > **"Nouvel Événement"**
2. Type : "Due Diligence initiale"
3. Documentez le processus

#### Étape 3 : Configuration des Critères (Optionnel)
1. Allez dans **"Paramétrage"**
2. Sélectionnez type de risque et famille de tiers
3. **Option A - Utiliser un template** :
   - Cliquez sur **"Charger Template"** si disponible
   - Les critères, poids et guides de notation sont pré-remplis
   - Modifiez si nécessaire
4. **Option B - Créer une configuration** :
   - Cliquez sur **"Nouvelle Grille"**
   - Ajoutez vos critères et sous-critères
   - Définissez les poids (total = 100%)
   - Rédigez les guides de notation pour chaque score
5. Sauvegardez votre configuration

#### Étape 4 : Évaluation des Risques
1. Cliquez sur **"Évaluations"** > **"Nouvelle Cotation"**
2. Sélectionnez le tiers
3. Pour chaque type de risque pertinent :
   - Sélectionnez le type (ex: "Risque anticorruption")
   - Attribuez un score (0-3) en vous aidant des guides de notation
   - Justifiez la raison
   - Ajoutez des détails
4. Répétez pour tous les risques applicables

#### Étape 5 : Visualisation Cartographique
1. Allez dans **"Cartographie Risques"**
2. Consultez la matrice des risques
3. Identifiez les zones critiques par famille
4. Filtrez par famille ou type de risque

#### Étape 6 : Réévaluation Périodique
1. L'application alerte automatiquement pour les cotations > 12 mois
2. Créez un événement "Réévaluation annuelle"
3. Mettez à jour les cotations
4. Documentez les évolutions

### Cas d'Usage : Configurer les Critères d'Évaluation

#### 🆕 Utilisation de l'Interface Grille (Nouvelle Fonctionnalité)

**Scénario** : Vous devez configurer les critères pour évaluer le risque anticorruption des mandataires.

1. **Accès** : Menu latéral > **"Paramétrage"**

2. **Sélection** :
   - Type de risque : **"Risque anticorruption"**
   - Famille de tiers : **"Mandataires"**
   - 💡 Un message vous informe si un template est disponible (fond vert) ou non (fond bleu)

3. **Charger un template** (si disponible) :
   - Cliquez sur **"Charger Template"** 
   - La grille affiche 5 critères avec leurs sous-critères
   - Chaque critère montre :
     - Nom, poids (%), commentaire
     - Guide de notation avec 4 niveaux (0-3)
     - Liste des sous-critères pondérés
   - **Badge total** : Affiche la somme des poids (doit être 100%)

4. **Personnaliser la configuration** :
   - **Modifier un critère** : Cliquez dans les champs pour éditer
   - **Guide de notation** : Développez/réduisez avec le bouton "Voir guide"
   - **Ajouter un sous-critère** : Bouton "+ Sous-critère"
   - **Supprimer un élément** : Bouton 🗑️ rouge
   - **Ajouter un critère** : Bouton "+ Ajouter Critère"

5. **Validation et sauvegarde** :
   - Vérifiez que le total = 100% (badge vert)
   - Si total ≠ 100%, le badge devient orange/rouge
   - Cliquez sur **"Sauvegarder Tout"**
   - Les critères ET sous-critères sont enregistrés en base

6. **Réutilisation** :
   - La configuration est maintenant disponible
   - Visible dans "Configurations Existantes" en bas de page
   - Boutons **"Éditer"** et **"Supprimer"** pour chaque config

**Avantages** :
- ✅ Saisie rapide : Tout visible en une page
- ✅ Guides intégrés : Aide à la décision lors des cotations
- ✅ Templates experts : Configurations éprouvées prêtes à l'emploi
- ✅ Validation temps réel : Pas d'erreurs de pondération
- ✅ Hiérarchie complète : Critères et sous-critères en un clic

### Cas d'Usage : Identifier les Familles à Risque

1. **Tableau de bord** : Consultez les alertes
2. **Cartographie Risques** :
   - Visualisez la matrice
   - Identifiez le "Top 5 familles à risque élevé"
3. **Action** : Cliquez sur une famille pour voir le détail
4. **Analyse** : Consultez les tiers concernés
5. **Décision** : Planifiez des actions correctives

## 🔧 API RESTful

### Endpoints Principaux

```javascript
// Tiers
GET /tables/tiers                  // Liste des tiers
POST /tables/tiers                 // Créer un tiers
DELETE /tables/tiers/{id}          // Supprimer

// Cotations
GET /tables/cotations              // Liste des évaluations
POST /tables/cotations             // Créer une évaluation

// Événements
GET /tables/evenements             // Liste des événements
POST /tables/evenements            // Créer un événement
```

### Exemple : Créer une Cotation Anticorruption

```javascript
const response = await fetch('tables/cotations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        tiers_id: 'abc123',
        risque: 'Risque anticorruption',
        famille: 'Mandataires',
        score: 1, // Risque élevé
        raison: 'Présence dans pays à risque élevé',
        details: 'Le mandataire opère dans une zone géographique identifiée comme à risque corruption par Transparency International. Surveillance renforcée requise.',
        date_cotation: new Date().toISOString(),
        utilisateur: 'compliance@entreprise.com'
    })
});
```

## 🎯 Fonctionnalités Avancées

### Alertes Automatiques
- ⚠️ **Cotations expirées** : Détection des évaluations > 12 mois
- 📊 **Dashboard en temps réel** : KPI actualisés
- 🎨 **Code couleur** : Identification visuelle des risques

### Cartographie Intelligente
- 📊 **Matrice de risques** : Visualisation globale empilée
- 🏆 **Top risques** : Classement automatique des familles critiques
- 🎯 **Navigation contextuelle** : Accès direct aux tiers d'une famille
- 🔍 **Filtres dynamiques** : Analyse ciblée

### Traçabilité Complète
- 📅 **Horodatage** : Toutes les actions sont datées
- 👤 **Utilisateur** : Identification de l'auteur
- 📝 **Historique** : Conservation de toutes les évaluations
- 💬 **Commentaires** : Documentation détaillée

## 🌟 Points Forts de l'Application

### Conformité Réglementaire
✅ **Loi Sapin II** : Traçabilité anticorruption  
✅ **LCB-FT** : Prévention du blanchiment  
✅ **RGPD** : Protection des données  
✅ **Devoir de vigilance** : ESG et droits humains  

### Gestion des Risques
✅ 12 types de risques couverts  
✅ Évaluation multi-critères  
✅ Cartographie par famille  
✅ Alertes automatiques  
✅ Vision consolidée  

### Efficacité Opérationnelle
✅ Centralisation des informations tiers  
✅ Automatisation des alertes  
✅ Visualisations interactives  
✅ Recherche et filtrage rapides  
✅ Interface intuitive  

## 📁 Structure du Projet

```
scoremytp/
├── index.html                   # Interface principale (26KB)
├── js/
│   ├── storage-adapter.js      # Simulation API localStorage (9KB)
│   ├── config.js               # Configuration métier (6KB)
│   ├── criteres-templates.js   # Templates critères pré-configurés (34KB) ✅
│   ├── parametrage-grid.js     # Interface grille paramétrage (30KB)
│   ├── cotation-detaillee.js   # Évaluation détaillée par critères (22KB) 🆕
│   ├── evenements-dashboard.js # Dashboard événements avec alertes (22KB)
│   ├── tiers-kys.js            # Interface Know Your Supplier (44KB)
│   ├── app.js                  # Logique applicative (22KB)
│   ├── modals.js               # Formulaires (31KB)
│   ├── cartographie.js         # Module cartographie (16KB)
│   ├── init-data.js            # Initialisation données fictives (22KB) ✅
│   └── debug-cartographie.js   # Utilitaire debug (1KB)
├── README.md                    # Documentation principale
├── DOCS-INDEX.md               # Index documentation
├── QUICK-START.md              # Guide démarrage rapide
├── INSTRUCTIONS.md             # Guide utilisateur complet
├── PROJECT-STRUCTURE.md        # Architecture technique
├── ARCHITECTURE.md             # Documentation architecture
├── CHANGELOG.md                # Historique versions
└── (CDN externes: Tailwind, Chart.js, Font Awesome)
```

## 🔮 Évolutions Possibles

### Fonctionnalités Métier
- 📊 **Scoring automatique** : Calcul basé sur critères pondérés
- 📧 **Notifications email** : Alertes de réévaluation
- 📄 **Rapports PDF** : Export des due diligence
- 🔍 **Enrichissement de données** : APIs externes (SIRENE, sanctions...)
- 📅 **Planning de due diligence** : Calendrier des évaluations
- 🔄 **Workflow de validation** : Circuit d'approbation
- 📊 **Tableaux de bord métier** : Par département, par risque
- 🌐 **Veille réglementaire** : Alertes sur changements normatifs

### Fonctionnalités Techniques
- 🔐 **Authentification SSO** : Connexion entreprise
- 📱 **Application mobile** : iOS/Android
- 💾 **Export Excel** : Données complètes
- 🔗 **Intégrations** : ERP, CRM, GRC
- 🧪 **Tests automatisés** : Qualité code
- 🌐 **Multilingue** : FR/EN/ES

## 📞 Support & Utilisation

### Données de Démonstration
L'application contient des exemples pour tester toutes les fonctionnalités.

### Conformité & Sécurité
- Les données sont stockées localement via l'API Table
- Respect des principes RGPD
- Traçabilité complète des actions

---

## 📈 Statistiques du Projet

- **8 tables** de données relationnelles
- **18 familles** de tiers
- **12 types** de risques
- **11 types** d'événements
- **45+ attributs KYS** pour identification exhaustive des tiers
- **237 KB** de code JavaScript (11 modules)
- **7 sections** principales
- **10 templates** de critères pré-configurés avec guides de notation
- **92 sous-critères** experts pré-définis
- **6 tiers fictifs** avec données KYS complètes pour test
- **Dashboard événements** avec alertes de réévaluation
- **Interface KYS** sur 5 onglets
- **Évaluation détaillée** critère par critère
- **Design 100%** original

---

**Développé avec 🛡️ pour une gestion professionnelle de la conformité tiers**

*ScoreMyTP - Protégez votre entreprise en maîtrisant vos risques tiers*

## 🎓 Contexte & Cas d'Usage

### Pourquoi ScoreMyTP ?

Les entreprises doivent aujourd'hui faire face à des obligations réglementaires croissantes en matière de gestion des risques liés aux tiers :
- Loi Sapin II (anticorruption)
- Devoir de vigilance
- LCB-FT (lutte contre le blanchiment)
- RGPD (protection des données)
- Risques cyber croissants

**ScoreMyTP** centralise et automatise la due diligence, permettant une conformité efficace et une maîtrise des risques.

## 🆕 Dernières Corrections (v2.1 - 2025-11-08)

### ✅ Problème Résolu : Templates de Paramétrage Accessibles

**Problème identifié** : Les templates n'étaient pas accessibles dans l'application.

**Cause** : Variable mal nommée (`CRITERES_TEMPLATES_COMPLETS` au lieu de `CRITERES_TEMPLATES`)

**Correction appliquée** :
- ✅ Renommage de la variable en `CRITERES_TEMPLATES`
- ✅ Correction de l'export dans `criteres-templates.js`
- ✅ Réécriture complète avec 10 templates (4 familles de risques)
- ✅ Alignement avec les types de risques dans `config.js`

**Résultat** : Les templates sont maintenant pleinement opérationnels dans la section Paramétrage.

### 🎯 Nouveaux Templates Disponibles

**4 familles de risques** avec **10 configurations expertes** :
1. **Cybersécurité** (2 variantes) - ISO 27001, MFA, PCA/PRA, RGPD
2. **Anticorruption** (3 variantes) - Sapin II, UBO, CPI, TRACFIN, PPE
3. **Fournisseur** (2 variantes) - Notation Banque de France, ISO 9001, performance
4. **ESG/RSE** (3 variantes) - ISO 14001, OIT, bilan carbone, QVT

**Total** : 92 sous-critères experts avec guides de notation détaillés

### 🆕 Évaluation Détaillée par Critères

**Nouveau module** : `cotation-detaillee.js` (22KB)

**Fonctionnalités** :
- **Workflow en 2 étapes** : Sélection (tiers + risque + famille) → Évaluation critère par critère
- **Chargement dynamique** : Récupération des critères configurés depuis la base de données
- **Guides de notation** : Affichage contextuel des niveaux 0-3 pour chaque critère
- **Calcul automatique** : Score global pondéré basé sur les poids
- **Traçabilité complète** : Sauvegarde du détail JSON avec scores et justifications
- **Gestion fallback** : Proposition d'évaluation simple si aucun paramétrage n'existe

**Avantages** :
- ✅ Évaluation méthodique et traçable
- ✅ Uniformité inter-évaluateurs grâce aux guides
- ✅ Calcul automatique du score global
- ✅ Justification obligatoire pour chaque critère
- ✅ Historique complet des évaluations

### 📦 Données de Test Enrichies

**Nouveau module** : `init-data.js` réécriture complète (22KB)

**6 tiers fictifs** avec **45+ attributs KYS** chacun :
1. **Cabinet Durand & Associés** - Mandataire, profil sain
2. **TechSolutions SARL** - Fournisseur IT, certifié ISO 27001 + SOC2
3. **Global Trading Partners SA** - Prestataire haut risque (offshore, PPE, alertes)
4. **Cabinet Lefebvre Expertise** - Expert-comptable
5. **Bâti Pro Construction** - Sous-traitant BTP
6. **Laurent Garcia Conseil** - Consultant indépendant

**Attributs complets** :
- Identité : SIRET, nom commercial, code NACE, N° TVA
- Structure : UBO, société mère, dirigeants, cotation bourse
- Financier : CA, notation, score Altman Z, assurance RC
- Conformité : Certifications, screening sanctions, PPE, antécédents, ESG
- Géographie : Risque pays, implantations internationales

**Profils de risque variés** :
- ✅ Profils sains pour tests de routine
- ⚠️ Profils à risque (offshore, PPE, sanctions) pour tester alertes

## 🆕 Fonctionnalités Précédentes (v2.0)

### Dashboard Événements avec Alertes de Réévaluation

**Module `evenements-dashboard.js`** (22KB) :
- 📊 **4 KPI Cards** : Total événements, mois en cours, réévaluations requises, à venir
- 🔔 **Système d'alertes intelligent** :
  - Calcul automatique basé sur la date de dernière cotation
  - 3 niveaux d'urgence (critique > 2 ans, élevée > 1 an, moyenne > 11 mois)
  - Liste des tiers nécessitant une réévaluation
- ⚡ **Actions rapides** :
  - Bouton "Voir Tiers" : Consultation détaillée
  - Bouton "Réévaluer" : Création d'événement pré-rempli
- 📈 **Graphique doughnut Chart.js** : Distribution des types d'événements
- 📋 **Table des événements récents** : 10 derniers avec actions

**Bénéfices** :
- ✅ Vision consolidée des événements
- ✅ Identification proactive des tiers à réévaluer
- ✅ Navigation directe vers les tiers concernés
- ✅ Respect des cycles de réévaluation (annual due diligence)
- ✅ Réduction des risques de cotations obsolètes

### Interface Know Your Supplier (KYS) Enrichie

**Module `tiers-kys.js`** (44KB) :
- 📋 **5 onglets thématiques** : Identité, Structure Juridique, Financier, Conformité, Contact & Activité
- 🎯 **45+ attributs** pour identification exhaustive :
  - **Identité** : SIRET, nom commercial, code NACE, N° TVA
  - **Structure** : UBO (bénéficiaires effectifs), dirigeants, société mère, cotation bourse
  - **Financier** : CA, effectif, notation, score Altman Z, assurance RC
  - **Conformité** : Certifications, screening sanctions, statut PPE, antécédents judiciaires, ESG, RGPD
  - **Géographie** : Risque pays, pays d'activité, implantations
- 📖 **Vue détaillée en lecture** : Consultation complète avec indicateurs visuels
- ✏️ **Édition complète** : Modification de tous les champs
- 🔔 **Alertes visuelles** : UBO, antécédents judiciaires, notes importantes
- 📊 **Score global** : Affichage de la moyenne des évaluations

**Principes KYS implémentés** :
- ✅ **Identification complète** : Tous les attributs légaux et réglementaires
- ✅ **Due diligence renforcée** : UBO, PPE, screening sanctions
- ✅ **Analyse de risque** : Notations financière, ESG, géographique
- ✅ **Conformité LCB-FT** : Bénéficiaires effectifs, antécédents
- ✅ **Documentation exhaustive** : Certifications, assurances, dirigeants

**Fonctionnalités techniques** :
- Navigation par onglets avec activation visuelle
- Notifications toast pour succès/erreur
- Compatibilité totale avec storage-adapter.js (production)
- Design responsive avec Tailwind CSS
- Validation des champs et messages d'aide contextuels

### Storage Adapter pour Déploiement Production

**Module `storage-adapter.js`** (9KB) :
- 🔧 **Interception de fetch()** : Redirection transparente vers localStorage
- 💾 **Simulation complète API RESTful** : GET, POST, PUT, PATCH, DELETE
- 🌐 **Déploiement universel** : Fonctionne sur GitHub Pages, Netlify, tout hébergement statique
- 🔄 **100% compatible** : Code identique en dev et production
- 📊 **8 tables** : tiers, relations, parties_prenantes, evenements, criteres, sous_criteres, cotations, utilisateurs

**Bénéfices** :
- ✅ Aucune modification de code pour production
- ✅ Pas de backend nécessaire
- ✅ Déploiement instantané
- ✅ Persistance des données dans le navigateur
- ✅ Évolutivité vers backend réel sans refactoring
