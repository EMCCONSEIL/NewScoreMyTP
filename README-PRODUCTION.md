# 🛡️ TiersGuard - Version Production

> **Application web de Due Diligence & Gestion des Risques Tiers**
> 
> ✅ Fonctionne partout : GitHub Pages, Netlify, hébergement web classique  
> ✅ Aucun serveur nécessaire  
> ✅ Données stockées localement (localStorage)

---

## 🎯 Ce qui a Changé (v2.1.1)

### Nouvelle Fonctionnalité : Storage Adapter

L'application utilise maintenant **localStorage** au lieu d'une API serveur :

```
❌ Avant : API Tables RESTful (serveur requis)
✅ Maintenant : localStorage (fonctionne partout)
```

### Pourquoi ce changement ?

L'API Tables n'était disponible que dans l'environnement de développement IA. Pour déployer en production (GitHub Pages, Netlify, hébergement web), nous avons créé un **Storage Adapter** qui simule cette API en utilisant le stockage local du navigateur.

---

## 🚀 Déploiement Ultra-Rapide

### Option 1 : GitHub Pages (5 minutes)

```bash
# 1. Pousser sur GitHub
git add .
git commit -m "feat: ajout storage adapter"
git push origin main

# 2. Activer GitHub Pages
# Settings > Pages > Deploy from branch: main

# 3. Accéder au site
# https://[votre-username].github.io/tiersguard/
```

📖 **Guide détaillé** : [PUBLICATION-RAPIDE.md](PUBLICATION-RAPIDE.md)

### Option 2 : Netlify / Vercel

- Connecter votre repository GitHub
- Déployer en 1 clic
- URL automatique fournie

### Option 3 : Hébergement Web Classique

- Uploader tous les fichiers via FTP
- Ça marche immédiatement !

---

## ✅ Avantages de la Version Production

### Pour les Utilisateurs

✅ **Gratuit** - Aucun coût de serveur  
✅ **Rapide** - Tout est local, instantané  
✅ **Privé** - Vos données restent dans votre navigateur  
✅ **Hors ligne** - Fonctionne sans internet (après premier chargement)  
✅ **Simple** - Aucune configuration nécessaire  

### Pour les Développeurs

✅ **Déploiement facile** - Juste uploader les fichiers  
✅ **Compatible 100%** - Code existant inchangé  
✅ **Aucune dépendance** - Pas de Node.js, pas de build  
✅ **Testable localement** - Double-clic sur index.html  

---

## 📦 Nouveaux Fichiers

### `js/storage-adapter.js` (9 KB)

Module qui simule l'API Tables :

```javascript
// Utilisation transparente (aucun changement de code)
fetch('tables/tiers') // Fonctionne comme avant !

// Utilitaires ajoutés
StorageAdapter.export() // Backup JSON
StorageAdapter.import(json) // Restore
StorageAdapter.reset() // Réinitialiser
```

### Documentation

- ✅ `DEPLOYMENT.md` - Guide complet de déploiement
- ✅ `PUBLICATION-RAPIDE.md` - Publication GitHub Pages en 5 min
- ✅ `README-PRODUCTION.md` - Ce fichier

---

## 🎯 Utilisation

### Premier Lancement

1. **Ouvrir l'application** (URL ou local)
2. **Initialiser les données** : Cliquer sur "🔧 Initialiser Données Demo"
3. **Recharger la page** (F5)
4. **Explorer** : Toutes les sections fonctionnent !

### Workflow Normal

1. **Créer/Modifier des tiers**
2. **Évaluer les risques**
3. **Visualiser la cartographie**
4. **Paramétrer les critères**
5. **Les données persistent** automatiquement

### Backup Régulier

Dans la console (F12) :

```javascript
// Exporter les données
const backup = StorageAdapter.export();
console.log(backup);

// Copier et sauvegarder dans un fichier .json
```

---

## ⚠️ Limites à Connaître

### Stockage Local

Les données sont dans le **localStorage** du navigateur :

| Aspect | Détail |
|--------|--------|
| **Portée** | Par navigateur (Chrome, Firefox, etc.) |
| **Synchronisation** | ❌ Pas de sync entre devices |
| **Persistance** | ✅ Données conservées après fermeture |
| **Effacement** | ⚠️ Vider le cache = perdre les données |
| **Capacité** | ~10 MB par domaine |
| **Collaboration** | ❌ Pas de temps réel multi-utilisateurs |

### Recommandations

✅ **Faire des backups** hebdomadaires  
✅ **Ne pas vider le cache** navigateur  
✅ **Usage individuel ou petite équipe**  
❌ **Pas pour données critiques/sensibles**  
❌ **Pas pour collaboration temps réel**  

---

## 🔄 Migration vers Backend Réel

Si vous avez besoin de :
- ✅ Synchronisation multi-utilisateurs
- ✅ Collaboration en temps réel
- ✅ Données centralisées
- ✅ Backup automatique
- ✅ Authentification

**Options** :
1. **Firebase** (Google) - Gratuit jusqu'à 50K op/jour
2. **Supabase** - PostgreSQL gratuit 500 MB
3. **Backend custom** - Node.js + PostgreSQL

**Migration** : Seul `storage-adapter.js` à modifier, le reste du code reste identique !

---

## 🧪 Tests

### Vérification Fonctionnelle

```bash
# 1. Ouvrir l'application
# 2. Console (F12) doit afficher :
🛡️ TiersGuard - Storage Adapter chargé
💾 Stockage: localStorage
📊 Tables: tiers, relations, ...

# 3. Tester chaque section :
✅ Dashboard
✅ Tiers
✅ Cartographie
✅ Évaluations
✅ Événements
✅ Utilisateurs
✅ Paramétrage
```

### Compatibilité Navigateurs

✅ **Chrome** 90+  
✅ **Firefox** 88+  
✅ **Safari** 14+  
✅ **Edge** 90+  
❌ Internet Explorer (non supporté)

---

## 📊 Monitoring

### Espace Utilisé

```javascript
// Dans la console (F12)
function getStorageSize() {
    let total = 0;
    for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
            total += localStorage[key].length + key.length;
        }
    }
    return (total / 1024).toFixed(2) + ' KB';
}

console.log('Espace utilisé:', getStorageSize());
```

### Contenu des Tables

```javascript
StorageAdapter.getTables().forEach(table => {
    const data = StorageAdapter.getTableData(table);
    console.log(`${table}: ${data.length} enregistrements`);
});
```

---

## 🔧 Configuration

### Modifier le Préfixe de Stockage

Dans `js/storage-adapter.js`, ligne 9 :

```javascript
const STORAGE_PREFIX = 'ma_societe_'; // Personnaliser ici
```

Utile si vous hébergez plusieurs instances sur le même domaine.

### Ajouter des Tables

Dans `js/storage-adapter.js`, ligne 10-19 :

```javascript
const TABLES = [
    'tiers',
    'relations',
    // ... tables existantes
    'ma_nouvelle_table' // Ajouter ici
];
```

---

## 📚 Documentation Complète

| Document | Utilité | Temps |
|----------|---------|-------|
| **PUBLICATION-RAPIDE.md** | Publier sur GitHub Pages | 5 min |
| **DEPLOYMENT.md** | Guide complet déploiement | 15 min |
| **README.md** | Documentation principale | 30 min |
| **PARAMETRAGE-GUIDE.md** | Guide paramétrage critères | 20 min |

---

## 🆘 Support

### Problème : Sections vides

**Cause** : storage-adapter.js pas chargé

**Solution** : Vérifier dans index.html qu'il est chargé EN PREMIER

### Problème : Données perdues

**Cause** : Cache vidé ou navigation privée

**Solution** : Backup régulier + ne pas utiliser mode privé

### Problème : Limite dépassée

**Cause** : Trop de données (>10 MB)

**Solution** : Nettoyer anciennes données ou migration backend

---

## 🎯 Cas d'Usage

### Pour Qui ?

✅ **PME** - Gestion interne des risques tiers  
✅ **Consultants** - Audit chez clients  
✅ **Équipes conformité** - Suivi due diligence  
✅ **Startups** - POC avant backend complet  
✅ **Formation** - Apprentissage gestion risques  

### Pour Quoi ?

✅ Tests et POC  
✅ Usage personnel/petite équipe  
✅ Démos clients  
✅ Formation utilisateurs  
⚠️ Pas pour production critique  

---

## 🚀 Roadmap

### v2.1.1 (Actuel)
- ✅ Storage Adapter localStorage
- ✅ Déploiement simplifié
- ✅ Documentation complète

### v2.2.0 (Planifié)
- [ ] Bouton backup intégré à l'UI
- [ ] Import/Export fichiers JSON
- [ ] Mode hors ligne complet

### v3.0.0 (Futur)
- [ ] Option Firebase backend
- [ ] Authentification utilisateurs
- [ ] Sync multi-devices

---

## 📞 Contact & Contribution

- 📖 Documentation : Voir tous les fichiers .md
- 🐛 Bugs : Ouvrir une issue sur GitHub
- 💡 Features : Pull requests bienvenues
- 🤝 Contribution : Lire CONTRIBUTING.md

---

## 📜 Licence

MIT License - Utilisation libre et gratuite

---

**🛡️ TiersGuard v2.1.1 - Production Ready !**

*Déployable en 5 minutes sur GitHub Pages*

```
🌐 Démo en ligne : https://[votre-username].github.io/tiersguard/
📦 Repository : https://github.com/[votre-username]/tiersguard
📖 Documentation : README.md, DEPLOYMENT.md, PUBLICATION-RAPIDE.md
```

---

## ⏭️ Prochaines Étapes

1. **Maintenant** : Lire [PUBLICATION-RAPIDE.md](PUBLICATION-RAPIDE.md)
2. **Aujourd'hui** : Déployer sur GitHub Pages
3. **Cette semaine** : Tester toutes les fonctionnalités
4. **Prochain sprint** : Implémenter backup automatique

**Commencer** : `📖 PUBLICATION-RAPIDE.md`
