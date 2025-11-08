# 🚀 Commandes Git Rapides - TiersGuard

Ce document regroupe toutes les commandes Git essentielles pour TiersGuard.

---

## ⚡ Configuration Rapide (5 minutes)

### Méthode Automatique (Recommandé)

#### Linux / macOS
```bash
# Rendre le script exécutable
chmod +x init-git.sh

# Exécuter le script
./init-git.sh
```

#### Windows (PowerShell)
```powershell
# Exécuter le script
.\init-git.ps1
```

---

## 📋 Configuration Manuelle

### 1. Initialiser Git

```bash
# Initialiser le dépôt
git init

# Vérifier le statut
git status
```

### 2. Configurer Git

```bash
# Configurer votre nom
git config --global user.name "Votre Nom"

# Configurer votre email
git config --global user.email "votre.email@example.com"

# Vérifier la configuration
git config --list
```

### 3. Premier Commit

```bash
# Ajouter tous les fichiers
git add .

# Créer le commit initial
git commit -m "feat: initial commit - TiersGuard v2.1.0"

# Renommer la branche en 'main'
git branch -M main
```

### 4. Lier à GitHub

```bash
# Ajouter le remote (remplacez [votre-username])
git remote add origin https://github.com/[votre-username]/tiersguard.git

# Vérifier le remote
git remote -v

# Pousser vers GitHub
git push -u origin main
```

---

## 🔄 Workflow Quotidien

### Voir le Statut

```bash
# Voir les fichiers modifiés
git status

# Voir les différences détaillées
git diff

# Voir les différences des fichiers staged
git diff --staged
```

### Commiter des Modifications

```bash
# Ajouter tous les fichiers modifiés
git add .

# OU ajouter des fichiers spécifiques
git add index.html js/app.js

# Voir ce qui va être commité
git status

# Commiter avec message
git commit -m "feat: ajout nouvelle fonctionnalité"

# Pousser vers GitHub
git push
```

### Récupérer les Modifications

```bash
# Récupérer les dernières modifications
git pull

# OU fetch + merge
git fetch origin
git merge origin/main
```

---

## 🌿 Gestion des Branches

### Créer et Utiliser des Branches

```bash
# Créer une nouvelle branche
git branch feature/nouvelle-fonctionnalite

# Basculer sur la branche
git checkout feature/nouvelle-fonctionnalite

# OU créer et basculer en une commande
git checkout -b feature/nouvelle-fonctionnalite

# Voir toutes les branches
git branch -a

# Voir la branche actuelle
git branch --show-current
```

### Merger des Branches

```bash
# Basculer sur main
git checkout main

# Merger la branche feature
git merge feature/nouvelle-fonctionnalite

# Pousser le merge
git push

# Supprimer la branche locale
git branch -d feature/nouvelle-fonctionnalite

# Supprimer la branche distante
git push origin --delete feature/nouvelle-fonctionnalite
```

---

## 📜 Historique et Logs

### Voir l'Historique

```bash
# Historique complet
git log

# Historique condensé
git log --oneline

# Historique graphique
git log --graph --oneline --all --decorate

# Derniers 5 commits
git log -5

# Historique d'un fichier
git log -- js/app.js

# Voir les modifications d'un commit
git show <commit-hash>
```

### Rechercher dans l'Historique

```bash
# Chercher dans les messages de commit
git log --grep="paramétrage"

# Chercher dans le code
git log -S "renderGrille"

# Commits d'un auteur
git log --author="Votre Nom"

# Commits entre deux dates
git log --since="2025-01-01" --until="2025-01-31"
```

---

## ⏪ Annuler des Modifications

### Annuler Modifications Non Commitées

```bash
# Annuler les modifications d'un fichier
git checkout -- fichier.js

# Annuler toutes les modifications
git checkout -- .

# Restaurer un fichier supprimé
git checkout -- fichier-supprime.js
```

### Annuler des Fichiers Staged

```bash
# Unstage un fichier
git reset HEAD fichier.js

# Unstage tous les fichiers
git reset HEAD

# Unstage et supprimer les modifications
git reset --hard HEAD
```

### Annuler des Commits

```bash
# Annuler le dernier commit (garder les modifications)
git reset --soft HEAD~1

# Annuler le dernier commit (supprimer les modifications)
git reset --hard HEAD~1

# Annuler les 3 derniers commits
git reset --soft HEAD~3

# Créer un commit qui annule un commit spécifique
git revert <commit-hash>
```

---

## 🏷️ Tags et Versions

### Créer des Tags

```bash
# Tag léger
git tag v2.1.0

# Tag annoté (recommandé)
git tag -a v2.1.0 -m "Version 2.1.0 - Interface grille paramétrage"

# Tag sur un commit spécifique
git tag -a v2.0.0 <commit-hash> -m "Version 2.0.0"

# Lister les tags
git tag

# Voir les détails d'un tag
git show v2.1.0
```

### Pousser des Tags

```bash
# Pousser un tag spécifique
git push origin v2.1.0

# Pousser tous les tags
git push origin --tags

# Supprimer un tag local
git tag -d v2.1.0

# Supprimer un tag distant
git push origin --delete v2.1.0
```

---

## 🔍 Recherche et Inspection

### Rechercher du Code

```bash
# Chercher une chaîne dans les fichiers
git grep "renderGrille"

# Chercher avec numéros de ligne
git grep -n "renderGrille"

# Chercher dans un type de fichier
git grep "renderGrille" -- "*.js"

# Compter les occurrences
git grep -c "renderGrille"
```

### Comparer des Branches

```bash
# Voir les différences entre branches
git diff main..feature/nouvelle-fonctionnalite

# Voir uniquement les fichiers différents
git diff --name-only main..feature/nouvelle-fonctionnalite

# Voir les commits d'une branche pas dans l'autre
git log main..feature/nouvelle-fonctionnalite
```

---

## 🗑️ Nettoyage

### Nettoyer les Fichiers Non Trackés

```bash
# Voir les fichiers qui seraient supprimés
git clean -n

# Supprimer les fichiers non trackés
git clean -f

# Supprimer aussi les dossiers
git clean -fd

# Supprimer aussi les fichiers ignorés
git clean -fdx
```

### Optimiser le Dépôt

```bash
# Optimiser le dépôt
git gc

# Optimisation agressive
git gc --aggressive --prune=now

# Vérifier l'intégrité
git fsck
```

---

## 🔗 Gestion des Remotes

### Gérer les Remotes

```bash
# Lister les remotes
git remote -v

# Ajouter un remote
git remote add upstream https://github.com/original/tiersguard.git

# Renommer un remote
git remote rename origin github

# Supprimer un remote
git remote remove upstream

# Changer l'URL d'un remote
git remote set-url origin https://github.com/nouveau-url/tiersguard.git
```

### Synchroniser avec le Remote

```bash
# Récupérer toutes les branches distantes
git fetch --all

# Récupérer et nettoyer les références
git fetch --prune

# Voir les branches distantes
git branch -r

# Voir toutes les branches (locales + distantes)
git branch -a
```

---

## 📝 Conventions de Messages de Commit

### Format Recommandé

```
<type>: <description courte>

[corps optionnel]

[footer optionnel]
```

### Types de Commits

| Type | Usage | Exemple |
|------|-------|---------|
| `feat` | Nouvelle fonctionnalité | `feat: ajout export PDF` |
| `fix` | Correction de bug | `fix: correction calcul poids` |
| `docs` | Documentation | `docs: mise à jour README` |
| `style` | Formatage, CSS | `style: amélioration UI grille` |
| `refactor` | Refactoring | `refactor: optimisation renderGrille` |
| `perf` | Amélioration performance | `perf: cache des templates` |
| `test` | Tests | `test: ajout tests unitaires` |
| `chore` | Maintenance | `chore: mise à jour dépendances` |

### Exemples Complets

```bash
# Fonctionnalité simple
git commit -m "feat: ajout bouton export configuration"

# Correction avec détails
git commit -m "fix: correction sauvegarde sous-critères

Le champ critere_id n'était pas correctement défini lors de la sauvegarde
des sous-critères, causant une erreur de foreign key.

Fixes #42"

# Documentation
git commit -m "docs: ajout exemples API dans README"

# Refactoring
git commit -m "refactor: extraction fonction calculTotal

Améliore la lisibilité et permet la réutilisation"
```

---

## 🆘 Dépannage Rapide

### Problème 1 : Merge Conflict

```bash
# Voir les fichiers en conflit
git status

# Éditer les fichiers en conflit
# Chercher les marqueurs: <<<<<<< HEAD

# Après résolution, ajouter les fichiers
git add fichier-resolu.js

# Finaliser le merge
git commit

# Ou annuler le merge
git merge --abort
```

### Problème 2 : Commit sur la Mauvaise Branche

```bash
# Annuler le commit (garder les modifications)
git reset --soft HEAD~1

# Changer de branche
git checkout branche-correcte

# Re-commiter
git commit -m "feat: commit sur la bonne branche"
```

### Problème 3 : Push Refusé

```bash
# Récupérer les modifications distantes
git pull --rebase

# Résoudre les conflits si nécessaire

# Pousser à nouveau
git push
```

### Problème 4 : Fichier Sensible Commité

```bash
# Supprimer du dépôt (garder en local)
git rm --cached fichier-sensible.txt

# Ajouter au .gitignore
echo "fichier-sensible.txt" >> .gitignore

# Commiter
git add .gitignore
git commit -m "chore: remove sensitive file from repo"

# Pousser
git push

# Note: L'historique contient toujours le fichier
# Pour purger complètement, utilisez git filter-branch ou BFG
```

---

## 🎯 Commandes Utiles Spécifiques à TiersGuard

### Développement de Nouvelles Features

```bash
# Créer une branche pour une nouvelle feature
git checkout -b feature/nouveau-template-risque

# Développer...
# Ajouter le template dans js/criteres-templates.js

# Commiter
git add js/criteres-templates.js
git commit -m "feat: ajout template Risque juridique × Clients"

# Pousser
git push -u origin feature/nouveau-template-risque

# Sur GitHub, créer une Pull Request
```

### Correction de Bug

```bash
# Créer une branche hotfix
git checkout -b fix/correction-validation-poids

# Corriger le bug dans js/parametrage-grid.js

# Tester

# Commiter
git add js/parametrage-grid.js
git commit -m "fix: correction validation poids total

Le calcul du total ne prenait pas en compte les poids à 0.
Ajout d'une vérification explicite.

Fixes #123"

# Pousser
git push -u origin fix/correction-validation-poids
```

### Mise à Jour Documentation

```bash
# Sur la branche main
git checkout main

# Modifier la documentation
# Éditer README.md, PARAMETRAGE-GUIDE.md, etc.

# Commiter
git add *.md
git commit -m "docs: mise à jour exemples API et guide paramétrage"

# Pousser
git push
```

---

## 📚 Alias Git Utiles

Ajoutez ces alias à votre configuration Git :

```bash
# Configuration des alias
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual 'log --graph --oneline --all --decorate'
git config --global alias.amend 'commit --amend --no-edit'

# Utilisation
git st          # au lieu de git status
git co main     # au lieu de git checkout main
git visual      # historique graphique
```

---

## 🔐 Sécurité

### Vérifier Avant de Commiter

```bash
# Vérifier les modifications
git diff

# Vérifier ce qui sera commité
git diff --staged

# Lister les fichiers qui seront commitésé
git status --short
```

### Fichiers à Ne JAMAIS Commiter

❌ Mots de passe ou clés API  
❌ Fichiers .env avec secrets  
❌ Données sensibles des utilisateurs  
❌ Tokens d'authentification  
❌ Certificats privés  

✅ Utilisez .gitignore pour les exclure automatiquement

---

## 📖 Ressources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [GIT-SETUP.md](GIT-SETUP.md) - Guide complet
- [CONTRIBUTING.md](CONTRIBUTING.md) - Guide de contribution

---

**🛡️ TiersGuard - Commandes Git Essentielles**

*Pour un guide détaillé, consultez [GIT-SETUP.md](GIT-SETUP.md)*
