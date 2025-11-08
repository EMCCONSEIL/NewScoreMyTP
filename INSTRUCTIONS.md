# 🚀 Instructions de Démarrage - TiersGuard

## ⚡ Démarrage Rapide

### 1. Ouvrir l'Application
- Ouvrez le fichier `index.html` dans votre navigateur web moderne (Chrome, Firefox, Edge, Safari)

### 2. Initialiser les Données de Démonstration

**🔴 IMPORTANT** : Lors du premier lancement, les sections "Cartographie Risques" et certaines statistiques seront vides car il n'y a pas encore de cotations.

#### Solution Automatique :

1. **Repérez le bouton flottant** en bas à droite de la page :
   - 🔧 **"Initialiser Données Demo"**

2. **Cliquez sur ce bouton**
   - Le script va automatiquement créer des cotations pour les tiers existants
   - Un message de confirmation s'affichera

3. **Rechargez la page** (F5)
   - Toutes les sections seront maintenant remplies avec des données
   - La cartographie affichera les graphiques

#### Que fait ce bouton ?

Le script d'initialisation :
- ✅ Lit tous les tiers existants dans la base
- ✅ Crée automatiquement 2-3 cotations par tiers
- ✅ Assigne des scores aléatoires mais cohérents
- ✅ Associe les risques aux bonnes familles :
  - **Fournisseur** → Fournisseurs, Prestataires
  - **Cybersécurité** → Prestataires, Infogérance  
  - **RSE** → Tous les tiers (1 sur 2)

### 3. Explorer l'Application

Une fois les données initialisées, vous pouvez :

#### 🏠 Tableau de Bord
- Voir les statistiques globales
- Consulter les graphiques de répartition
- Voir les 10 dernières cotations

#### 🗺️ Cartographie Risques ⭐
- **Matrice des risques** : Vue globale par famille et score
- **Top 5 familles** : Les plus critiques
- **Répartition par criticité** : Graphique doughnut
- **Détail par famille** : Statistiques détaillées avec compteurs

#### 🏢 Tiers
- Liste de tous les tiers
- Recherche par nom ou SIRET
- Création de nouveaux tiers
- Vue détaillée (3 onglets)

#### ⭐ Évaluations
- Liste toutes les cotations
- Filtrage par type de risque
- Création de nouvelles évaluations
- 12 types de risques disponibles

#### 📅 Événements
- Historique des événements
- 11 types d'événements
- Vue en cartes modernes

#### 👥 Utilisateurs
- Gestion des accès
- 3 niveaux de permissions

#### ⚙️ Paramétrage
- Configuration des critères d'évaluation
- Organisation par type de risque

## 🎯 Workflow Type

### Évaluer un Nouveau Tiers

1. **Créer le tiers**
   ```
   Tiers → Nouveau Tiers
   - Remplir le formulaire
   - Choisir la famille (18 choix)
   - Statut initial
   ```

2. **Créer un événement**
   ```
   Événements → Nouvel Événement
   - Type: "Due Diligence initiale"
   - Documenter le processus
   ```

3. **Évaluer les risques**
   ```
   Évaluations → Nouvelle Cotation
   - Sélectionner le tiers
   - Choisir le type de risque
   - Attribuer un score (0-3)
   - Justifier
   ```

4. **Visualiser**
   ```
   Cartographie Risques
   - Voir la position du tiers
   - Identifier les zones critiques
   ```

## 🔧 Dépannage

### La Cartographie est Vide

**Cause** : Pas de cotations dans la base

**Solution** :
1. Cliquez sur "🔧 Initialiser Données Demo" (bouton flottant en bas à droite)
2. Attendez le message de confirmation
3. Rechargez la page (F5)

### Les Graphiques ne S'affichent Pas

**Cause** : Chart.js n'est pas chargé

**Solution** :
- Vérifiez votre connexion internet (CDN requis)
- Rechargez la page
- Consultez la console du navigateur (F12)

### Erreur "Cannot read property of undefined"

**Cause** : Données non chargées

**Solution** :
- Rechargez la page
- Vérifiez que l'API fonctionne
- Consultez la console pour plus de détails

## 📊 Données Actuelles

### Tiers Préchargés (8)
1. Cabinet Juridique Leblanc & Associés (BPO)
2. Notaire Maître Dubois (CAC)
3. Agence Immobilière Premium (Intermédiaires)
4. Mandataire Invest Partners (Intermédiaires) - Monaco
5. Cabinet d'Expertise Comptable Martin (CAC)
6. IT Services & Consulting (Prestataires)
7. Distributeur Européen Pro (Fournisseurs)
8. Consultant Stratégie & Performance (Infogérance)

### Critères Préchargés (5)
- Qualité des livraisons (Fournisseur)
- Respect des délais (Fournisseur)
- Sécurité IT (Cybersécurité)
- Protection données (Cybersécurité)
- Impact environnemental (RSE)

### Utilisateurs (1)
- Admin Principal (admin@entreprise.com)
- Tous les droits activés

## 🌟 Fonctionnalités Avancées

### Filtres Dynamiques
- **Cartographie** : Filtrer par famille OU type de risque
- **Évaluations** : Filtrer par type de risque
- **Tiers** : Recherche en temps réel

### Alertes Automatiques
- Cotations expirées > 12 mois
- Affichage dans le tableau de bord
- Badge d'alerte sur les tiers concernés

### Navigation Contextuelle
- Clic sur une famille → Liste des tiers de cette famille
- Clic sur un tiers → Vue détaillée avec 3 onglets
- Navigation fluide entre les sections

## 📞 Support

En cas de problème :
1. Consultez ce fichier INSTRUCTIONS.md
2. Vérifiez la console du navigateur (F12)
3. Rechargez la page
4. Réinitialisez les données avec le bouton 🔧

## 🎓 Formation

### Pour les Responsables Conformité
- Focus sur la section Cartographie Risques
- Utiliser les filtres pour cibler des familles spécifiques
- Exporter les données (fonctionnalité future)

### Pour les Gestionnaires de Tiers
- Focus sur la section Tiers
- Maintenir les informations à jour
- Créer des événements régulièrement

### Pour les Auditeurs
- Focus sur la section Évaluations
- Documenter chaque cotation
- Utiliser les commentaires détaillés

---

**Bon démarrage avec TiersGuard ! 🛡️**
