# 🚀 Publication Rapide - TiersGuard sur GitHub Pages

## ⚡ En 3 Étapes (5 minutes)

---

## ✅ Étape 1 : Vérifier le Code (30 secondes)

### Vérifier que storage-adapter.js est chargé

Ouvrez `index.html` et vérifiez que vous avez :

```html
<!-- Vers la fin du fichier, AVANT </body> -->
<script src="js/storage-adapter.js"></script>
<script src="js/config.js"></script>
<!-- ... autres scripts ... -->
```

✅ Le fichier `js/storage-adapter.js` existe  
✅ Il est chargé EN PREMIER (avant tous les autres)

---

## 🔄 Étape 2 : Pousser sur GitHub (2 minutes)

### Si Git n'est PAS encore initialisé

```bash
# Initialiser Git
git init
git add .
git commit -m "feat: ajout storage adapter pour déploiement"
git branch -M main

# Créer le repository sur GitHub
# Aller sur https://github.com/new
# Nom: tiersguard
# ⚠️ NE PAS cocher "Add README" ou ".gitignore"

# Lier et pousser (remplacer [votre-username])
git remote add origin https://github.com/[votre-username]/tiersguard.git
git push -u origin main
```

### Si Git est DÉJÀ initialisé

```bash
# Ajouter les nouveaux fichiers
git add .
git commit -m "feat: ajout storage adapter pour déploiement production"
git push origin main
```

---

## 🌐 Étape 3 : Activer GitHub Pages (2 minutes)

### Sur GitHub.com

1. **Aller sur votre repository**
   - `https://github.com/[votre-username]/tiersguard`

2. **Cliquer sur Settings** (⚙️ en haut)

3. **Dans le menu gauche, cliquer sur Pages**

4. **Configurer** :
   - Source : **"Deploy from a branch"**
   - Branch : **`main`** / **`(root)`**
   - Cliquer **Save**

5. **Attendre 1-2 minutes** (déploiement automatique)

6. **Rafraîchir la page** - Vous verrez :
   ```
   ✅ Your site is live at https://[votre-username].github.io/tiersguard/
   ```

---

## 🎉 C'est Fait !

Votre application est maintenant **en ligne** et accessible à :

```
https://[votre-username].github.io/tiersguard/
```

---

## 🧪 Tester Votre Site

1. **Ouvrir l'URL** dans un navigateur

2. **Vérifier que la page s'affiche**
   - Logo TiersGuard visible
   - Menu latéral présent
   - Pas d'erreurs visibles

3. **Initialiser les données**
   - Cliquer sur le bouton violet **"🔧 Initialiser Données Demo"** en bas à droite
   - Attendre 5 secondes
   - Message de confirmation

4. **Recharger la page** (F5)

5. **Tester les sections** :
   - ✅ Dashboard → Graphiques visibles
   - ✅ Tiers → Liste de 8 tiers
   - ✅ Cartographie → Matrice colorée
   - ✅ Évaluations → Liste des cotations
   - ✅ Paramétrage → Templates disponibles

6. **Vérifier la console** (F12) :
   - Pas d'erreurs rouges critiques
   - Devrait afficher : "🛡️ TiersGuard - Storage Adapter chargé"

---

## ✅ Tout fonctionne ?

Félicitations ! Votre application est maintenant **publique** et **fonctionnelle** ! 🎉

Vous pouvez partager l'URL avec votre équipe.

---

## 📊 Fonctionnement

### Comment ça marche ?

L'application utilise maintenant le **localStorage** du navigateur pour stocker les données :

```
Avant (dev IA) → API Tables RESTful (serveur)
Maintenant → localStorage (navigateur)
```

### Avantages

✅ **Gratuit** - Pas de serveur nécessaire  
✅ **Rapide** - Tout est local  
✅ **Privé** - Données dans votre navigateur  
✅ **Hors ligne** - Fonctionne sans internet (après premier chargement)  

### Limites

⚠️ **Données locales** - Chaque navigateur a ses propres données  
⚠️ **Pas de sync** - Pas de synchronisation entre utilisateurs  
⚠️ **Cache** - Effacer le cache = perdre les données  
⚠️ **Limite** - Environ 10 MB de stockage  

### Recommandations

📦 **Faire des backups** régulièrement (voir ci-dessous)  
👥 **Pour usage en équipe** - Envisager un backend réel  
🔒 **Données sensibles** - Ne pas stocker d'infos critiques  

---

## 💾 Backup des Données

### Exporter (Sauvegarder)

Dans la console du navigateur (F12) :

```javascript
// Exporter toutes les données
const backup = StorageAdapter.export();

// Copier dans le presse-papier
copy(backup);

// Ou télécharger automatiquement
const blob = new Blob([backup], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'tiersguard-backup.json';
a.click();
```

### Importer (Restaurer)

```javascript
// Coller votre JSON de backup
const backupJSON = `{ ... JSON ici ... }`;

// Importer
StorageAdapter.import(backupJSON);

// Recharger
location.reload();
```

---

## 🔧 Personnalisation

### Changer l'URL

Par défaut : `https://[votre-username].github.io/tiersguard/`

Pour personnaliser :

**Option 1 : Renommer le Repository**
- Settings > Repository name → `mon-nom`
- URL devient : `https://[votre-username].github.io/mon-nom/`

**Option 2 : Custom Domain**
- Settings > Pages > Custom domain
- Entrer votre domaine (ex: `tiersguard.monentreprise.com`)
- Configurer DNS chez votre registrar

### Changer le Titre

Dans `index.html`, ligne 6 :
```html
<title>TiersGuard - Mon Entreprise</title>
```

### Changer le Logo/Nom

Dans `index.html`, lignes 121-124 :
```html
<h1 class="text-xl font-bold">Mon Entreprise</h1>
<p class="text-xs text-blue-200">Due Diligence</p>
```

---

## 🔄 Mettre à Jour le Site

Après des modifications locales :

```bash
# 1. Commiter les changements
git add .
git commit -m "feat: ajout nouvelle fonctionnalité"

# 2. Pousser sur GitHub
git push origin main

# 3. Attendre 1-2 minutes
# Le site se met à jour automatiquement
```

---

## 🆘 Problèmes Courants

### Problème 1 : "Site not found"

**Cause** : Pages pas encore activées ou déploiement en cours

**Solution** :
1. Vérifier Settings > Pages est configuré
2. Attendre 2-3 minutes
3. Rafraîchir

### Problème 2 : "404 on js files"

**Cause** : Fichiers non poussés sur GitHub

**Solution** :
```bash
git status  # Vérifier les fichiers
git add js/storage-adapter.js  # Ajouter le fichier manquant
git commit -m "fix: ajout storage-adapter"
git push origin main
```

### Problème 3 : Sections vides / Menu ne marche pas

**Cause** : `storage-adapter.js` non chargé en premier

**Solution** :
1. Ouvrir F12 > Console
2. Si erreur "fetch is not defined" ou "tables/ not found"
3. Vérifier que `storage-adapter.js` est bien chargé AVANT les autres scripts

### Problème 4 : Données disparaissent

**Cause** : localStorage effacé (cache vidé, navigation privée)

**Solution** :
- Faire des backups réguliers
- Ne pas utiliser mode navigation privée
- Expliquer aux utilisateurs

---

## 📊 Statistiques d'Utilisation

Voir dans la console (F12) :

```javascript
// Espace utilisé
function getStorageSize() {
    let total = 0;
    for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
            total += localStorage[key].length + key.length;
        }
    }
    return (total / 1024).toFixed(2) + ' KB';
}
console.log('Espace:', getStorageSize());

// Nombre d'enregistrements par table
StorageAdapter.getTables().forEach(table => {
    const data = StorageAdapter.getTableData(table);
    console.log(table + ':', data.length);
});
```

---

## 🎯 Prochaines Étapes

### Court Terme
1. ✅ Partager l'URL avec votre équipe
2. ✅ Tester toutes les fonctionnalités
3. ✅ Faire un premier backup des données

### Moyen Terme
1. 🔄 Personnaliser le design (logo, couleurs)
2. 📝 Ajouter vos propres critères
3. 📊 Créer vos propres templates

### Long Terme
1. 🚀 Envisager un backend réel (Firebase, Supabase)
2. 👥 Implémenter authentification
3. 🔄 Synchronisation multi-utilisateurs

---

## 📚 Documentation Complète

Pour plus de détails :
- 📖 [DEPLOYMENT.md](DEPLOYMENT.md) - Guide complet déploiement
- 🛠️ [README.md](README.md) - Documentation principale
- 🆕 [NOUVEAUTES-v2.1.md](NOUVEAUTES-v2.1.md) - Nouvelles fonctionnalités

---

## ✅ Checklist Finale

- [ ] Code poussé sur GitHub
- [ ] GitHub Pages activé
- [ ] Site accessible via URL
- [ ] "Initialiser Données Demo" fonctionne
- [ ] Toutes les sections du menu fonctionnent
- [ ] Pas d'erreurs dans la console (F12)
- [ ] Backup des données effectué
- [ ] URL partagée avec l'équipe

---

**🎉 Félicitations !**

Votre application TiersGuard est maintenant **en ligne** et **opérationnelle** !

---

**🛡️ TiersGuard - Due Diligence & Gestion des Risques Tiers**

*Maintenant disponible sur GitHub Pages*

```
🌐 Votre site : https://[votre-username].github.io/tiersguard/
```
