# 🚀 Configuration Git & Push vers GitHub

Ce guide vous accompagne pour créer un dépôt Git local et le pousser sur GitHub.

---

## 📋 Prérequis

1. **Git installé** : Vérifiez avec `git --version`
2. **Compte GitHub** : Créez-en un sur [github.com](https://github.com)
3. **Authentification GitHub** : Token personnel ou SSH configuré

---

## 🔧 Étape 1 : Initialiser le Dépôt Local

### Ouvrez un terminal dans le dossier du projet

```bash
# Vérifier que vous êtes dans le bon dossier
pwd
# Doit afficher le chemin vers tiersguard/

# Lister les fichiers
ls -la
# Doit afficher index.html, js/, README.md, etc.
```

### Initialiser Git

```bash
# Initialiser le dépôt Git
git init

# Vérifier l'initialisation
git status
# Doit afficher "On branch main" ou "On branch master"
```

### Configurer Git (si première fois)

```bash
# Configurer votre nom
git config --global user.name "Votre Nom"

# Configurer votre email
git config --global user.email "votre.email@example.com"

# Vérifier la configuration
git config --list
```

---

## 📦 Étape 2 : Premier Commit

### Ajouter tous les fichiers

```bash
# Ajouter tous les fichiers au staging
git add .

# Vérifier les fichiers ajoutés
git status
# Doit lister tous les fichiers en vert
```

### Créer le commit initial

```bash
# Commit initial avec message descriptif
git commit -m "feat: initial commit - TiersGuard v2.1.0 with grid paramétrage"

# Vérifier le commit
git log --oneline
# Doit afficher votre commit
```

---

## 🌐 Étape 3 : Créer le Dépôt sur GitHub

### Option A : Via l'Interface Web (Recommandé)

1. Allez sur [github.com](https://github.com)
2. Cliquez sur le bouton **"+"** en haut à droite
3. Sélectionnez **"New repository"**
4. Remplissez :
   - **Repository name** : `tiersguard`
   - **Description** : `Plateforme Due Diligence & Gestion des Risques Tiers`
   - **Visibility** : Public ou Private (selon votre choix)
   - ⚠️ **NE COCHEZ PAS** : "Add a README file" (déjà existant)
   - ⚠️ **NE COCHEZ PAS** : "Add .gitignore" (déjà existant)
   - ⚠️ **NE COCHEZ PAS** : "Choose a license" (déjà existant)
5. Cliquez sur **"Create repository"**

### Option B : Via GitHub CLI (Alternative)

```bash
# Si vous avez GitHub CLI installé
gh repo create tiersguard --public --source=. --remote=origin
```

---

## 🔗 Étape 4 : Lier le Dépôt Local à GitHub

### Récupérer l'URL du dépôt

Après avoir créé le repo sur GitHub, vous verrez une page avec plusieurs options. Copiez l'URL HTTPS ou SSH :

- **HTTPS** : `https://github.com/[votre-username]/tiersguard.git`
- **SSH** : `git@github.com:[votre-username]/tiersguard.git`

### Ajouter le remote

```bash
# Avec HTTPS (recommandé pour débuter)
git remote add origin https://github.com/[votre-username]/tiersguard.git

# OU avec SSH (si configuré)
git remote add origin git@github.com:[votre-username]/tiersguard.git

# Vérifier le remote
git remote -v
# Doit afficher :
# origin  https://github.com/[votre-username]/tiersguard.git (fetch)
# origin  https://github.com/[votre-username]/tiersguard.git (push)
```

---

## ⬆️ Étape 5 : Pousser vers GitHub

### Pousser la branche principale

```bash
# Renommer la branche en 'main' (si nécessaire)
git branch -M main

# Pousser vers GitHub
git push -u origin main

# Entrer vos identifiants GitHub si demandé
# (ou votre token personnel si vous utilisez 2FA)
```

### Vérifier le push

```bash
# Vérifier le statut
git status
# Doit afficher "Your branch is up to date with 'origin/main'"

# Voir l'historique
git log --oneline --graph --decorate --all
```

---

## ✅ Étape 6 : Vérification

### Sur GitHub

1. Allez sur `https://github.com/[votre-username]/tiersguard`
2. Vérifiez que tous les fichiers sont présents :
   - ✅ index.html
   - ✅ js/ (avec 8 fichiers)
   - ✅ README.md
   - ✅ Documentation (11 fichiers .md)
   - ✅ LICENSE
   - ✅ .gitignore
3. Vérifiez que le README s'affiche correctement
4. Explorez les fichiers pour confirmer le contenu

### Sur votre machine

```bash
# Vérifier la connexion avec GitHub
git remote show origin

# Doit afficher les détails du remote
```

---

## 🔄 Workflow Git pour Futures Modifications

### Après avoir modifié des fichiers

```bash
# Voir les modifications
git status

# Ajouter les fichiers modifiés
git add .
# OU ajouter des fichiers spécifiques
git add index.html js/app.js

# Commit avec message descriptif
git commit -m "feat: ajout nouvelle fonctionnalité X"
# OU
git commit -m "fix: correction bug dans Y"
# OU
git commit -m "docs: mise à jour documentation Z"

# Pousser vers GitHub
git push
```

### Conventions de Messages de Commit

| Préfixe | Utilisation | Exemple |
|---------|-------------|---------|
| `feat:` | Nouvelle fonctionnalité | `feat: ajout export PDF` |
| `fix:` | Correction de bug | `fix: correction calcul total poids` |
| `docs:` | Documentation uniquement | `docs: ajout exemple API` |
| `style:` | CSS, formatage | `style: amélioration UI grille` |
| `refactor:` | Refactoring | `refactor: optimisation renderGrille` |
| `test:` | Ajout de tests | `test: ajout tests unitaires` |
| `chore:` | Maintenance | `chore: mise à jour dépendances` |

---

## 🌿 Créer des Branches (Optionnel)

### Pour développer une nouvelle feature

```bash
# Créer et basculer sur une nouvelle branche
git checkout -b feature/nouvelle-fonctionnalite

# Faire vos modifications
# ...

# Commit
git add .
git commit -m "feat: implémentation nouvelle fonctionnalité"

# Pousser la branche
git push -u origin feature/nouvelle-fonctionnalite

# Sur GitHub, créer une Pull Request
# Merger après review
```

### Revenir sur la branche principale

```bash
# Basculer sur main
git checkout main

# Récupérer les dernières modifications
git pull origin main
```

---

## 🆘 Dépannage

### Problème 1 : "remote origin already exists"

```bash
# Supprimer le remote existant
git remote remove origin

# Ajouter à nouveau
git remote add origin https://github.com/[votre-username]/tiersguard.git
```

### Problème 2 : Authentification échoue (HTTPS)

```bash
# Utiliser un Personal Access Token au lieu du mot de passe
# 1. Allez sur GitHub > Settings > Developer settings > Personal access tokens
# 2. Générez un token avec scope "repo"
# 3. Utilisez le token comme mot de passe lors du push
```

### Problème 3 : "failed to push some refs"

```bash
# Récupérer les changements distants d'abord
git pull origin main --rebase

# Puis pousser
git push origin main
```

### Problème 4 : Fichiers non trackés

```bash
# Vérifier .gitignore
cat .gitignore

# Forcer l'ajout si nécessaire
git add -f chemin/vers/fichier

# Ou mettre à jour .gitignore
echo "fichier-a-ignorer.tmp" >> .gitignore
git add .gitignore
git commit -m "chore: mise à jour .gitignore"
```

---

## 📚 Commandes Git Utiles

### Voir l'historique

```bash
# Historique complet
git log

# Historique condensé
git log --oneline

# Historique graphique
git log --graph --oneline --all --decorate

# Historique d'un fichier
git log -- js/app.js
```

### Annuler des modifications

```bash
# Annuler modifications non commitées
git checkout -- fichier.js

# Annuler dernier commit (garder les modifications)
git reset --soft HEAD~1

# Annuler dernier commit (supprimer les modifications)
git reset --hard HEAD~1
```

### Voir les différences

```bash
# Différences non staged
git diff

# Différences staged
git diff --staged

# Différences avec le dernier commit
git diff HEAD
```

### Ignorer des fichiers

```bash
# Éditer .gitignore
nano .gitignore

# Ajouter des patterns
echo "*.log" >> .gitignore
echo "node_modules/" >> .gitignore

# Appliquer .gitignore sur fichiers déjà trackés
git rm --cached fichier-a-ignorer
git commit -m "chore: ignore fichier-a-ignorer"
```

---

## 🎯 Checklist Finale

Avant de considérer votre setup Git comme complet :

- [ ] Dépôt Git local initialisé (`git init`)
- [ ] Configuration Git (nom, email) effectuée
- [ ] Tous les fichiers ajoutés (`git add .`)
- [ ] Commit initial créé
- [ ] Dépôt GitHub créé (public ou privé)
- [ ] Remote origin configuré
- [ ] Push réussi vers GitHub
- [ ] Vérification sur github.com que tout est présent
- [ ] README.md s'affiche correctement
- [ ] .gitignore fonctionne (pas de fichiers indésirables)

---

## 🔐 Sécurité

### Ne JAMAIS commiter

- ❌ Mots de passe ou clés API
- ❌ Fichiers .env avec secrets
- ❌ Données sensibles des utilisateurs
- ❌ Tokens d'authentification
- ❌ Fichiers de configuration avec credentials

### Utilisez

- ✅ .gitignore pour exclure les fichiers sensibles
- ✅ Variables d'environnement pour les secrets
- ✅ .env.example pour documenter les variables nécessaires
- ✅ GitHub Secrets pour les CI/CD

---

## 🎓 Ressources Complémentaires

### Documentation Git
- [Git Documentation Officielle](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Pro Git Book (Gratuit)](https://git-scm.com/book/fr/v2)

### Tutoriels
- [Learn Git Branching](https://learngitbranching.js.org/)
- [GitHub Learning Lab](https://lab.github.com/)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)

### Outils Visuels
- [GitHub Desktop](https://desktop.github.com/) - Client graphique
- [GitKraken](https://www.gitkraken.com/) - Client Git avancé
- [VS Code Git Integration](https://code.visualstudio.com/docs/editor/versioncontrol)

---

## ✅ Vous êtes Prêt !

Votre projet TiersGuard est maintenant sur GitHub ! 🎉

**Prochaines étapes** :
1. Ajouter un README attrayant (déjà fait ✅)
2. Configurer GitHub Pages si vous voulez une démo en ligne
3. Inviter des collaborateurs
4. Créer des Issues pour le tracking des bugs/features
5. Mettre en place des GitHub Actions (CI/CD) si nécessaire

**Partagez votre travail** :
```
Votre repository est accessible sur :
https://github.com/[votre-username]/tiersguard

Partagez-le avec votre équipe ! 🚀
```

---

**🛡️ TiersGuard - Maintenant sur GitHub !**

*Pour toute question, consultez [CONTRIBUTING.md](CONTRIBUTING.md)*
