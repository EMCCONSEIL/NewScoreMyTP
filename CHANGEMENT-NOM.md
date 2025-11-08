# 📝 Changement de Nom : TiersGuard → ScoreMyTP

## ✅ Modifications Effectuées

### Fichiers Modifiés

#### 1. `index.html` (3 occurrences)
- **Ligne 6** : Titre de la page
  ```html
  <title>ScoreMyTP - Due Diligence & Gestion des Risques Tiers</title>
  ```
  
- **Ligne 123** : Nom dans la sidebar
  ```html
  <h1 class="text-xl font-bold">ScoreMyTP</h1>
  ```
  
- **Ligne 190** : Banner de bienvenue
  ```html
  <h3 class="text-2xl font-bold mb-2">👋 Bienvenue sur ScoreMyTP</h3>
  ```

#### 2. `js/storage-adapter.js` (3 occurrences)
- **Ligne 9** : Préfixe localStorage
  ```javascript
  const STORAGE_PREFIX = 'scoremytp_';
  ```
  
- **Ligne 54** : ID du projet
  ```javascript
  gs_project_id: 'scoremytp-local',
  ```
  
- **Ligne 310** : Message console
  ```javascript
  console.log('🛡️ ScoreMyTP - Storage Adapter chargé');
  ```

---

## 📊 Résumé

| Fichier | Occurrences | Modifiées |
|---------|-------------|-----------|
| `index.html` | 3 | ✅ |
| `js/storage-adapter.js` | 3 | ✅ |
| **Total** | **6** | **✅** |

---

## 🎯 Impact

### Interface Utilisateur
- ✅ Titre du navigateur : "ScoreMyTP"
- ✅ Logo/Nom dans la sidebar : "ScoreMyTP"
- ✅ Banner de bienvenue : "Bienvenue sur ScoreMyTP"

### Stockage
- ✅ Clés localStorage : `scoremytp_tiers`, `scoremytp_cotations`, etc.
- ✅ Project ID : `scoremytp-local`

### Console
- ✅ Message de chargement : "🛡️ ScoreMyTP - Storage Adapter chargé"

---

## 🔄 Données Existantes

### Si vous aviez déjà des données avec "tiersguard_"

Les anciennes données ne seront pas automatiquement migrées car le préfixe localStorage a changé.

#### Option 1 : Migrer les Données (Recommandé)

Dans la console du navigateur (F12) :

```javascript
// Sauvegarder les anciennes données
const oldData = {};
const oldPrefix = 'tiersguard_';
const newPrefix = 'scoremytp_';
const tables = ['tiers', 'relations', 'parties_prenantes', 'evenements', 'criteres', 'sous_criteres', 'cotations', 'utilisateurs'];

// Copier vers nouveau préfixe
tables.forEach(table => {
    const oldKey = oldPrefix + table;
    const newKey = newPrefix + table;
    const data = localStorage.getItem(oldKey);
    if (data) {
        localStorage.setItem(newKey, data);
        console.log(`✅ Migré: ${table}`);
    }
});

console.log('✅ Migration terminée - Rechargez la page');
```

#### Option 2 : Recommencer (Données Demo)

Simplement cliquer sur "Initialiser Données Demo" pour repartir de zéro.

---

## ✅ Vérification

Après le changement, vérifier :

### 1. Interface
- [ ] Titre navigateur affiche "ScoreMyTP"
- [ ] Sidebar affiche "ScoreMyTP"
- [ ] Banner dit "Bienvenue sur ScoreMyTP"

### 2. Console (F12)
- [ ] Message : "🛡️ ScoreMyTP - Storage Adapter chargé"
- [ ] Pas d'erreurs

### 3. localStorage
Dans la console :
```javascript
Object.keys(localStorage).filter(k => k.startsWith('scoremytp_'))
```
Doit afficher les 8 tables avec le préfixe `scoremytp_`.

---

## 📝 Note

La documentation (fichiers .md) n'a **PAS** été mise à jour comme demandé. Seuls les fichiers de code source ont été modifiés.

---

**✅ Changement de nom terminé !**

L'application s'appelle maintenant **ScoreMyTP** dans l'interface et le code.
