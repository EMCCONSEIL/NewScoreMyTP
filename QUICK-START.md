# ⚡ Démarrage Ultra-Rapide - TiersGuard

## 🎯 En 3 Étapes

### Étape 1️⃣ : Ouvrir l'Application
```
📁 Ouvrez index.html dans votre navigateur
```

### Étape 2️⃣ : Initialiser les Données
```
🔧 Cliquez sur le bouton flottant en bas à droite :
   "Initialiser Données Demo"
⏳ Attendez 5-10 secondes
✅ Message de confirmation
🔄 Rechargez la page (F5)
```

### Étape 3️⃣ : Explorer
```
🗺️ Allez dans "Cartographie Risques"
📊 Visualisez la matrice des risques
🎯 Filtrez par famille ou type de risque
```

---

## 🎨 Interface Visuelle

### Menu Principal (Sidebar Gauche)
```
🏠 Tableau de bord   → Vue d'ensemble, KPI, graphiques
🏢 Tiers             → Liste complète, recherche, création
🗺️ Cartographie      → Matrice risques, top 5, statistiques ⭐
⭐ Évaluations       → Cotations, filtres, nouvelle évaluation
📅 Événements        → Historique, création événement
👥 Utilisateurs      → Gestion accès, permissions
⚙️ Paramétrage       → Critères d'évaluation
```

### Cartographie des Risques (Section Clé 🔥)
```
┌─────────────────────────────────────────┐
│ 📊 Matrice des Risques                  │
│    Graphique empilé par famille         │
│    🔴 Critique | 🟠 Élevé               │
│    🟡 Modéré | 🟢 Faible                │
├─────────────────────────────────────────┤
│ 🏆 Top 5 Familles à Risque Élevé        │
│    1. Intermédiaires  (Score: 0.5)      │
│    2. BPO             (Score: 1.2)      │
│    ...                                   │
├─────────────────────────────────────────┤
│ 🎯 Répartition par Criticité            │
│    Graphique doughnut                   │
├─────────────────────────────────────────┤
│ 📋 Détail par Famille                   │
│    ├─ Mandataires      [2 tiers]        │
│    │  🔴1 🟠0 🟡1 🟢0                   │
│    ├─ Avocats          [1 tiers]        │
│    │  🔴0 🟠0 🟡1 🟢2                   │
│    └─ ...                                │
└─────────────────────────────────────────┘
```

---

## 🎯 Cas d'Usage Rapides

### Trouver les Tiers les Plus Risqués
```bash
1. Tableau de bord → Consulter "Alertes" (rouge)
2. Cartographie → Top 5 Familles
3. Clic sur famille → Liste des tiers
4. Clic sur tiers → Détail avec onglets
```

### Évaluer un Nouveau Tiers
```bash
1. Tiers → Nouveau Tiers
   → Remplir formulaire
   → Famille: "Mandataires"
   → Statut: "En attente validation"
   
2. Évaluations → Nouvelle Cotation
   → Sélectionner le tiers
   → Risque: "Risque anticorruption"
   → Score: 0 (critique) si pays risque
   → Raison: "Présence pays à risque"
   
3. Événements → Nouvel Événement
   → Type: "Due Diligence initiale"
   → Documenter
   
4. Cartographie → Visualiser position
```

### Générer un Rapport (Manuel)
```bash
1. Tableau de bord → Capture d'écran
2. Cartographie → Capture matrice
3. Tiers → Export liste (à venir)
4. Évaluations → Filtrer + copier tableau
```

---

## 🔍 Raccourcis Clavier

```
F5         → Recharger l'application
F12        → Console développeur (debug)
Ctrl+F     → Recherche dans page actuelle
```

---

## 🚨 Résolution Problèmes Courants

### Problème : Cartographie Vide
```
❌ Cause    : Pas de cotations
✅ Solution : Cliquer "🔧 Initialiser Données Demo"
              puis recharger (F5)
```

### Problème : Bouton Initialiser N'apparaît Pas
```
❌ Cause    : Script non chargé
✅ Solution : Vérifier console (F12)
              Recharger la page
```

### Problème : Graphiques Ne S'affichent Pas
```
❌ Cause    : CDN Chart.js non chargé
✅ Solution : Vérifier connexion internet
              Recharger la page
```

### Problème : "Cannot read property..."
```
❌ Cause    : Données non chargées
✅ Solution : Recharger la page
              Vérifier API fonctionne
```

---

## 📊 Comprendre les Scores

### Échelle de Risque (0-3)
```
🔴 0 = CRITIQUE   → Action immédiate
🟠 1 = ÉLEVÉ      → Surveillance renforcée
🟡 2 = MODÉRÉ     → Surveillance standard
🟢 3 = FAIBLE     → Surveillance allégée
```

### Calcul Criticité Globale
```
Criticité tiers = Score le plus BAS de toutes ses cotations

Exemple:
Tiers X cotations:
- Risque anticorruption: 2 (modéré)
- Risque cyber: 1 (élevé)
- Risque financier: 3 (faible)

→ Criticité globale = 1 (élevé)
   Car on prend le risque le plus critique
```

---

## 🎓 Vidéo Tutoriel (à venir)

### Modules Prévus
1. ⏱️ 2 min - Tour rapide de l'interface
2. ⏱️ 5 min - Créer et évaluer un tiers
3. ⏱️ 3 min - Utiliser la cartographie
4. ⏱️ 4 min - Workflow due diligence complet

---

## 📞 Aide

### Ressources
- 📖 **README.md** - Documentation complète
- 📋 **INSTRUCTIONS.md** - Guide détaillé
- 📝 **CHANGELOG.md** - Historique modifications
- ⚡ **QUICK-START.md** - Ce fichier

### Console Debug
```javascript
// Ouvrir console (F12) et taper:
console.log(state);              // Voir toutes les données
console.log(state.tiers);        // Voir les tiers
console.log(state.cotations);    // Voir les cotations
renderCartographie();            // Forcer re-render
```

---

## ✅ Checklist Premier Lancement

```
☐ Ouvrir index.html
☐ Voir le banner d'accueil bleu
☐ Repérer le bouton 🔧 en bas à droite
☐ Cliquer sur le bouton
☐ Attendre message confirmation
☐ Recharger page (F5)
☐ Vérifier statistiques dashboard > 0
☐ Aller dans Cartographie
☐ Voir les graphiques
☐ Tester les filtres
☐ Explorer les autres sections
☐ Créer un nouveau tiers (optionnel)
☐ Créer une évaluation (optionnel)
```

---

**🎉 Vous êtes prêt ! Explorez TiersGuard !**

**🛡️ Besoin d'aide ? Consultez INSTRUCTIONS.md ou README.md**
