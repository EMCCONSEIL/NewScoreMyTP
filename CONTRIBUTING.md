# 🤝 Guide de Contribution - TiersGuard

Merci de votre intérêt pour contribuer à TiersGuard !

## 📋 Table des Matières

- [Code de Conduite](#code-de-conduite)
- [Comment Contribuer](#comment-contribuer)
- [Développement Local](#développement-local)
- [Standards de Code](#standards-de-code)
- [Processus de Pull Request](#processus-de-pull-request)

---

## 🤝 Code de Conduite

Ce projet adhère à un code de conduite. En participant, vous vous engagez à maintenir un environnement respectueux et inclusif.

---

## 💡 Comment Contribuer

### Signaler un Bug

1. Vérifiez que le bug n'a pas déjà été signalé
2. Ouvrez une issue avec le label `bug`
3. Incluez :
   - Description claire du problème
   - Étapes pour reproduire
   - Comportement attendu vs observé
   - Navigateur et version
   - Captures d'écran si pertinent

### Proposer une Fonctionnalité

1. Ouvrez une issue avec le label `enhancement`
2. Décrivez :
   - La fonctionnalité souhaitée
   - Le cas d'usage métier
   - Les bénéfices attendus
   - Une proposition d'implémentation (optionnel)

### Améliorer la Documentation

- Corrigez les fautes de frappe
- Clarifiez les explications
- Ajoutez des exemples
- Mettez à jour les captures d'écran

---

## 💻 Développement Local

### Prérequis

- Navigateur web moderne (Chrome, Firefox, Edge)
- Éditeur de code (VS Code recommandé)
- Connaissances : HTML, CSS, JavaScript ES6+

### Installation

```bash
# Cloner le repository
git clone https://github.com/[votre-username]/tiersguard.git
cd tiersguard

# Ouvrir dans votre éditeur
code .

# Lancer l'application
# Ouvrez simplement index.html dans votre navigateur
```

### Structure du Projet

```
tiersguard/
├── index.html                   # Point d'entrée
├── js/
│   ├── config.js               # Configuration métier
│   ├── criteres-templates.js   # Templates
│   ├── parametrage-grid.js     # Interface grille
│   ├── app.js                  # Logique principale
│   ├── modals.js               # Formulaires
│   ├── cartographie.js         # Visualisations
│   ├── init-data.js            # Données demo
│   └── debug-cartographie.js   # Debug
└── docs/                       # Documentation
```

---

## 📝 Standards de Code

### JavaScript

```javascript
// ✅ Bon
function calculerScore(criteres) {
    if (!criteres || criteres.length === 0) {
        return 0;
    }
    
    const total = criteres.reduce((sum, c) => sum + c.poids, 0);
    return total / criteres.length;
}

// ❌ Mauvais
function calc(c) {
    return c.reduce((s,x)=>s+x.poids,0)/c.length
}
```

### Conventions de Nommage

- **Variables** : `camelCase` (ex: `currentGridData`)
- **Fonctions** : `camelCase` (ex: `renderGrilleCriteres`)
- **Constantes** : `UPPER_SNAKE_CASE` (ex: `APP_CONFIG`)
- **Classes CSS** : `kebab-case` (ex: `gradient-primary`)

### Commentaires

```javascript
// ✅ Bon : Commentaires utiles
// Validate that total weights = 100%
if (total !== 100) {
    alert(`Total est ${total}% (doit être 100%)`);
    return;
}

// ❌ Mauvais : Commentaires évidents
// Set variable to true
isValid = true;
```

### Gestion des Erreurs

```javascript
// ✅ Bon
try {
    const response = await fetch('tables/criteres', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    
    return await response.json();
} catch (error) {
    console.error('Erreur lors de la sauvegarde:', error);
    alert('Erreur lors de la sauvegarde. Veuillez réessayer.');
}
```

---

## 🔄 Processus de Pull Request

### 1. Fork et Branch

```bash
# Fork le repository sur GitHub
# Cloner votre fork
git clone https://github.com/[votre-username]/tiersguard.git
cd tiersguard

# Créer une branche pour votre feature
git checkout -b feature/ma-nouvelle-fonctionnalite
```

### 2. Développer

- Faites vos modifications
- Testez dans plusieurs navigateurs
- Vérifiez la console (F12) pour les erreurs
- Testez avec des données réelles

### 3. Commit

```bash
# Conventions de commit
git commit -m "feat: ajout scoring automatique"
git commit -m "fix: correction bug sauvegarde sous-critères"
git commit -m "docs: mise à jour README avec exemples"
git commit -m "style: amélioration UI grille paramétrage"
```

**Préfixes de commit** :
- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation uniquement
- `style:` Formatage, CSS
- `refactor:` Refactoring de code
- `test:` Ajout de tests
- `chore:` Maintenance

### 4. Push et Pull Request

```bash
# Push vers votre fork
git push origin feature/ma-nouvelle-fonctionnalite
```

Sur GitHub :
1. Ouvrez une Pull Request depuis votre fork
2. Remplissez le template de PR
3. Liez les issues concernées
4. Attendez la review

### 5. Review et Merge

- Répondez aux commentaires de review
- Effectuez les modifications demandées
- Une fois approuvée, la PR sera mergée

---

## 🧪 Tests

### Tests Manuels

Avant de soumettre une PR, testez :

1. **Chargement initial**
   ```
   - Ouvrir index.html
   - Vérifier absence d'erreurs console
   - Vérifier affichage correct
   ```

2. **Navigation**
   ```
   - Tester chaque section du menu
   - Vérifier changement de titre
   - Vérifier chargement des données
   ```

3. **Fonctionnalités modifiées**
   ```
   - Tester tous les cas d'usage
   - Tester les cas limites
   - Vérifier messages d'erreur
   ```

4. **Multi-navigateurs**
   ```
   - Chrome/Edge
   - Firefox
   - Safari (si possible)
   ```

### Checklist PR

- [ ] Le code fonctionne sans erreurs console
- [ ] Les fonctionnalités existantes ne sont pas cassées
- [ ] La documentation est mise à jour si nécessaire
- [ ] Les commentaires sont clairs et utiles
- [ ] Le code suit les conventions du projet
- [ ] Les commits sont bien nommés

---

## 📚 Ressources

### Documentation Interne
- [README.md](README.md) - Vue d'ensemble
- [PROJECT-STRUCTURE.md](PROJECT-STRUCTURE.md) - Architecture
- [PARAMETRAGE-GUIDE.md](PARAMETRAGE-GUIDE.md) - Guide paramétrage

### Technologies Utilisées
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Chart.js](https://www.chartjs.org/docs)
- [Font Awesome](https://fontawesome.com/icons)

### Standards Web
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript Info](https://javascript.info/)

---

## 🎯 Idées de Contribution

### Débutant
- Corriger des fautes de frappe dans la documentation
- Améliorer les messages d'erreur
- Ajouter des exemples dans les guides

### Intermédiaire
- Créer de nouveaux templates de critères
- Améliorer l'UI/UX de la grille
- Ajouter des validations de formulaires

### Avancé
- Implémenter le scoring automatique
- Ajouter l'export/import de configurations
- Créer un système de versioning des critères
- Développer des tests automatisés

---

## 📧 Contact

Pour toute question :
- Ouvrez une issue avec le label `question`
- Consultez les issues existantes
- Lisez la [documentation](README.md)

---

**Merci de contribuer à TiersGuard ! 🛡️**

*Ensemble, construisons la meilleure plateforme de Due Diligence*
