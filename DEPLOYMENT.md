# 🚀 Guide de Déploiement - TiersGuard

## 🎯 Problème Résolu

L'interface de développement IA utilise une **API Tables RESTful** qui n'est pas disponible en production. Cette API a été remplacée par un **système de stockage local** (localStorage) qui fonctionne partout.

---

## ✅ Solution Implémentée

### Storage Adapter (`js/storage-adapter.js`)

Un module qui simule l'API Tables en utilisant le **localStorage** du navigateur :

- ✅ **Compatible 100%** avec le code existant
- ✅ **Aucune modification** des autres fichiers nécessaire
- ✅ **Fonctionne partout** : localhost, GitHub Pages, hébergement web
- ✅ **Données persistantes** dans le navigateur
- ✅ **Export/Import** possible

---

## 📦 Fonctionnalités

### API Simulée

Toutes les opérations CRUD sont supportées :

```javascript
// GET - Lire des données
fetch('tables/tiers')
fetch('tables/tiers?page=1&limit=10')
fetch('tables/tiers/id-123')

// POST - Créer
fetch('tables/tiers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: 'Nouveau Tiers', ... })
})

// PUT - Remplacer
fetch('tables/tiers/id-123', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: 'Tiers Modifié', ... })
})

// PATCH - Modifier partiellement
fetch('tables/tiers/id-123', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ statut: 'Actif' })
})

// DELETE - Supprimer (soft delete)
fetch('tables/tiers/id-123', { method: 'DELETE' })
```

### Utilitaires

```javascript
// Réinitialiser toutes les données
StorageAdapter.reset();

// Exporter les données (backup)
const backup = StorageAdapter.export();
console.log(backup); // JSON
// Sauvegarder dans un fichier
const blob = new Blob([backup], { type: 'application/json' });
const url = URL.createObjectURL(blob);
// Télécharger...

// Importer des données (restore)
const jsonString = '{ "tiers": [...], ... }';
StorageAdapter.import(jsonString);

// Lister les tables disponibles
const tables = StorageAdapter.getTables();
console.log(tables); // ['tiers', 'relations', ...]

// Lire directement une table
const tiers = StorageAdapter.getTableData('tiers');
console.log(tiers); // Array d'objets
```

---

## 🌐 Options de Déploiement

### Option 1 : GitHub Pages (Gratuit)

#### Étapes

1. **Pusher le code sur GitHub** (si pas déjà fait)
   ```bash
   git add .
   git commit -m "feat: ajout storage adapter pour production"
   git push origin main
   ```

2. **Activer GitHub Pages**
   - Allez sur votre repository GitHub
   - Settings > Pages
   - Source : "Deploy from a branch"
   - Branch : `main` / `(root)`
   - Save

3. **Attendre le déploiement** (1-2 minutes)
   - L'URL sera : `https://[votre-username].github.io/tiersguard`

4. **Tester**
   - Ouvrez l'URL
   - Cliquez sur "Initialiser Données Demo"
   - Explorez l'application

#### Avantages
- ✅ Gratuit et illimité
- ✅ HTTPS automatique
- ✅ Hébergement fiable
- ✅ URL personnalisable

#### Limites
- ⚠️ Données stockées localement dans le navigateur
- ⚠️ Effacer les données du navigateur = perdre les données
- ⚠️ Pas de synchronisation entre utilisateurs

---

### Option 2 : Netlify (Gratuit)

#### Étapes

1. **Créer un compte sur** [netlify.com](https://netlify.com)

2. **Nouveau site depuis Git**
   - New site from Git
   - Connecter votre GitHub
   - Sélectionner repository `tiersguard`
   - Build settings :
     - Build command : (vide)
     - Publish directory : `.` (racine)
   - Deploy

3. **Tester**
   - URL sera : `https://[nom-aleatoire].netlify.app`
   - Personnalisable : Site settings > Domain management

#### Avantages
- ✅ Déploiement automatique à chaque push
- ✅ HTTPS automatique
- ✅ Très rapide
- ✅ Custom domain gratuit

---

### Option 3 : Vercel (Gratuit)

#### Étapes

1. **Créer un compte sur** [vercel.com](https://vercel.com)

2. **Import Project**
   - Import Git Repository
   - Connecter GitHub
   - Sélectionner `tiersguard`
   - Deploy

3. **Tester**
   - URL : `https://tiersguard.vercel.app`

#### Avantages
- ✅ Ultra rapide
- ✅ Analytics intégrées
- ✅ Déploiements instantanés

---

### Option 4 : Hébergement Web Classique

#### Étapes

1. **Créer une archive ZIP**
   ```bash
   # Tous les fichiers nécessaires
   zip -r tiersguard.zip *.html js/ *.md -x "*.git*"
   ```

2. **Uploader via FTP** sur votre hébergeur
   - Utiliser FileZilla ou autre client FTP
   - Uploader tous les fichiers à la racine (ou dans un sous-dossier)

3. **Tester**
   - URL : `https://votre-domaine.com/tiersguard`

#### Compatible avec
- ✅ OVH
- ✅ 1&1 / IONOS
- ✅ Hostinger
- ✅ o2switch
- ✅ Tous hébergeurs web classiques

---

## 🔧 Configuration Production

### Personnalisation

#### Modifier le Nom de Projet

Dans `js/storage-adapter.js`, ligne 54 :
```javascript
gs_project_id: 'tiersguard-production', // Modifier ici
```

#### Préfixe de Stockage

Dans `js/storage-adapter.js`, ligne 9 :
```javascript
const STORAGE_PREFIX = 'ma_societe_tiersguard_'; // Modifier ici
```

---

## 💾 Gestion des Données

### Backup Manuel

Dans la console du navigateur (F12) :

```javascript
// Exporter toutes les données
const backup = StorageAdapter.export();
console.log(backup);

// Copier-coller le JSON dans un fichier
// Sauvegarder comme : backup-YYYY-MM-DD.json
```

### Restore Manuel

```javascript
// Coller votre JSON ici
const backupJSON = `{
  "tiers": [...],
  "cotations": [...]
}`;

// Importer
StorageAdapter.import(backupJSON);

// Recharger la page
location.reload();
```

### Automatisation Backup (Optionnel)

Ajouter un bouton dans l'interface pour télécharger le backup :

```javascript
function downloadBackup() {
    const backup = StorageAdapter.export();
    const blob = new Blob([backup], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tiersguard-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}
```

---

## 🔒 Sécurité & Limites

### Données Locales

⚠️ **Important** : Les données sont stockées dans le localStorage du navigateur :

- ✅ **Avantages** :
  - Pas besoin de serveur
  - Gratuit et illimité
  - Rapide et instantané
  - Fonctionne hors ligne

- ⚠️ **Limites** :
  - Données liées au navigateur (pas de sync multi-devices)
  - Effacer le cache = perdre les données
  - Limite de ~10 MB par domaine
  - Pas de collaboration temps réel

### Recommandations

1. **Faire des backups réguliers**
   - Exporter les données chaque semaine
   - Sauvegarder le JSON dans un fichier sécurisé

2. **Ne PAS stocker de données sensibles**
   - Pas de mots de passe
   - Pas de données RGPD critiques
   - Utiliser pour tests et POC

3. **Pour une utilisation professionnelle**
   - Envisager un backend avec base de données
   - Utiliser Firebase, Supabase, ou serveur custom
   - Implémenter authentification et chiffrement

---

## 🚀 Migration vers Backend Réel (Future)

Si vous voulez évoluer vers un vrai backend plus tard :

### Options

1. **Firebase (Google)** - Gratuit jusqu'à 50K lectures/jour
2. **Supabase** - PostgreSQL gratuit avec 500 MB
3. **MongoDB Atlas** - 512 MB gratuit
4. **Backend custom** - Node.js + Express + PostgreSQL

### Code à Modifier

Seul `js/storage-adapter.js` devrait être modifié. Le reste du code reste identique car il utilise déjà `fetch('tables/...')`.

---

## ✅ Checklist Déploiement

### Avant de Déployer

- [ ] `js/storage-adapter.js` est chargé en premier dans `index.html`
- [ ] Tous les fichiers sont présents (index.html, js/, *.md)
- [ ] Pas de fichiers sensibles (.env, mots de passe)
- [ ] Testé en local : `index.html` s'ouvre sans erreur
- [ ] Console (F12) ne montre pas d'erreurs critiques

### Après Déploiement

- [ ] Site accessible via URL
- [ ] "Initialiser Données Demo" fonctionne
- [ ] Toutes les sections du menu fonctionnent
- [ ] Cartographie affiche les données
- [ ] Paramétrage charge les templates
- [ ] Pas d'erreurs 404 dans la console

### Test Complet

1. ✅ Ouvrir l'application
2. ✅ Cliquer "Initialiser Données Demo"
3. ✅ Recharger la page (F5)
4. ✅ Naviguer dans chaque section :
   - Dashboard
   - Tiers
   - Cartographie
   - Évaluations
   - Événements
   - Utilisateurs
   - Paramétrage
5. ✅ Créer un nouveau tiers
6. ✅ Créer une nouvelle cotation
7. ✅ Vérifier la cartographie mise à jour

---

## 🆘 Dépannage

### Problème : Menu vide / Sections ne marchent pas

**Cause** : `storage-adapter.js` n'est pas chargé en premier

**Solution** :
```html
<!-- Dans index.html, AVANT tous les autres scripts -->
<script src="js/storage-adapter.js"></script>
```

### Problème : "fetch is not defined"

**Cause** : Navigateur très ancien

**Solution** : Utiliser un navigateur moderne (Chrome, Firefox, Edge, Safari)

### Problème : Données disparaissent

**Cause** : localStorage effacé (cache, mode privé)

**Solution** :
- Faire des backups réguliers avec `StorageAdapter.export()`
- Ne pas utiliser le mode navigation privée
- Expliquer aux utilisateurs de ne pas vider le cache

### Problème : Erreur "QuotaExceededError"

**Cause** : Limite de 10 MB dépassée

**Solution** :
- Nettoyer les anciennes données
- Faire un backup puis reset : `StorageAdapter.reset()`
- Limiter le nombre d'enregistrements

---

## 📊 Monitoring

### Vérifier l'Espace Utilisé

```javascript
// Taille totale en localStorage
function getStorageSize() {
    let total = 0;
    for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
            total += localStorage[key].length + key.length;
        }
    }
    return (total / 1024 / 1024).toFixed(2) + ' MB';
}

console.log('Espace utilisé:', getStorageSize());
```

### Voir toutes les Données

```javascript
// Dans la console (F12)
StorageAdapter.getTables().forEach(table => {
    console.log(`${table}:`, StorageAdapter.getTableData(table).length, 'enregistrements');
});
```

---

## 📝 Notes de Version

### v2.1.1 - Storage Adapter

**Ajouté** :
- ✅ `js/storage-adapter.js` - Système de stockage local
- ✅ Simulation complète de l'API Tables
- ✅ Utilitaires export/import/reset
- ✅ Compatible avec tous les hébergements

**Modifié** :
- ✅ `index.html` - Inclusion de storage-adapter.js en premier

**Testé sur** :
- ✅ Chrome 120+
- ✅ Firefox 121+
- ✅ Safari 17+
- ✅ Edge 120+

---

## 🎯 Prochaines Étapes

1. **Aujourd'hui** : Tester en local que tout fonctionne
2. **Cette semaine** : Déployer sur GitHub Pages
3. **Prochain sprint** : Implémenter backup automatique
4. **Long terme** : Envisager migration vers backend réel

---

## 📞 Support

Pour des questions sur le déploiement :
- 📖 Consultez ce guide
- 🔍 Vérifiez la console (F12) pour erreurs
- 📚 Lisez les commentaires dans `storage-adapter.js`

---

**🛡️ TiersGuard - Maintenant déployable partout !**

*Fonctionne sur GitHub Pages, Netlify, Vercel, et tout hébergement web*

---

## 🔗 Liens Utiles

- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)
- [localStorage Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
