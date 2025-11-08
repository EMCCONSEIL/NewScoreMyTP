# 🎯 Guide Complet : Paramétrage des Critères avec Interface Grille

## 📋 Vue d'ensemble

La nouvelle interface de paramétrage en grille vous permet de configurer tous vos critères et sous-critères d'évaluation en une seule vue unifiée, avec des guides de notation intégrés pour faciliter les cotations futures.

## ✨ Nouveautés Principales

### 1. Interface Unifiée
- ✅ Tous les critères et sous-critères visibles simultanément
- ✅ Édition en ligne sans popups multiples
- ✅ Vue hiérarchique claire

### 2. Templates Pré-configurés
- ✅ 4 configurations expertes prêtes à l'emploi
- ✅ Basées sur les meilleures pratiques
- ✅ Personnalisables selon vos besoins

### 3. Guides de Notation Intégrés
- ✅ Aide contextuelle pour chaque score (0-3)
- ✅ Justification facilitée lors des cotations
- ✅ Cohérence dans l'évaluation des risques

### 4. Validation Automatique
- ✅ Vérification en temps réel des poids (total = 100%)
- ✅ Badge coloré indiquant l'état
- ✅ Prévention des erreurs de configuration

## 🚀 Démarrage Rapide

### Accès au Module
1. Ouvrez TiersGuard
2. Menu latéral > **"Paramétrage"**
3. Vous accédez à l'interface grille

### Configuration en 5 Minutes

**Étape 1** : Sélectionnez votre contexte
- Type de risque : ex. "Risque anticorruption"
- Famille de tiers : ex. "Mandataires"

**Étape 2** : Chargez un template (si disponible)
- Cliquez sur "Charger Template"
- Les critères se remplissent automatiquement

**Étape 3** : Personnalisez si nécessaire
- Modifiez les noms, poids, commentaires
- Ajustez les guides de notation

**Étape 4** : Vérifiez le total
- Le badge doit afficher "Total: 100%"

**Étape 5** : Sauvegardez
- Cliquez sur "Sauvegarder Tout"
- ✅ Configuration prête à l'emploi !

## 📚 Templates Disponibles

### 1. Risque Anticorruption × Mandataires
**5 critères principaux** avec 10 sous-critères

#### Critère 1 : Éthique et intégrité (25%)
- Code d'éthique formalisé (40%)
- Charte anticorruption (30%)
- Engagement de la direction (30%)

**Guides de notation** :
- **0 - Critique** : Aucun document, absence totale de politique anticorruption
- **1 - Élevé** : Documents existants mais non appliqués ou obsolètes
- **2 - Modéré** : Politique anticorruption formalisée et diffusée
- **3 - Faible** : Politique robuste, formation régulière, contrôles effectifs

#### Critère 2 : Programme de conformité (30%)
- Procédures anticorruption (50%)
- Responsable conformité dédié (50%)

**Guides de notation** :
- **0** : Pas de programme anticorruption, risque majeur
- **1** : Programme minimal, non structuré, peu appliqué
- **2** : Programme structuré mais sans audit régulier
- **3** : Programme complet avec audits réguliers et mise à jour

#### Critère 3 : Formation et sensibilisation (15%)
- Formation régulière (60%)
- Support documentaire (40%)

#### Critère 4 : Bénéficiaires effectifs (20%)
- Identification bénéficiaires (100%)

#### Critère 5 : Liens agents publics (10%)
- Déclaration liens publics (100%)

### 2. Risque Anticorruption × Professionnels Immobilier
**2 critères principaux** avec 6 sous-critères

#### Critère 1 : Conformité LCB-FT (60%)
Sous-critères liés à la lutte contre le blanchiment

#### Critère 2 : Transparence transactions (40%)
Sous-critères sur la traçabilité

### 3. Risque Cyber × Prestataires Services
**5 critères principaux** avec 11 sous-critères

#### Critère 1 : Politique de sécurité (25%)
#### Critère 2 : Certifications (20%)
#### Critère 3 : Conformité RGPD (20%)
#### Critère 4 : Plan de continuité (20%)
#### Critère 5 : Audits de sécurité (15%)

### 4. Risque Fournisseur × Fournisseurs
**5 critères principaux** avec 10 sous-critères

#### Critère 1 : Fiabilité financière (25%)
#### Critère 2 : Qualité des produits/services (25%)
#### Critère 3 : Capacité de livraison (20%)
#### Critère 4 : Gestion des risques (20%)
#### Critère 5 : RSE et éthique (10%)

## 🎨 Interface : Éléments Visuels

### Badge Total Poids
- 🟢 **Vert** : Total = 100% (Parfait !)
- 🟠 **Orange** : Total < 100% (Manque du poids)
- 🔴 **Rouge** : Total > 100% (Trop de poids)

### En-têtes de Critères
- Fond bleu dégradé
- Icône 📋 pour identifier visuellement
- Bouton collapse pour réduire/développer

### Zones de Guide de Notation
- **Score 0** : Fond rouge clair
- **Score 1** : Fond orange clair
- **Score 2** : Fond jaune clair
- **Score 3** : Fond vert clair

### Boutons d'Action
- 🟢 **Vert** : Ajouter (critère, sous-critère)
- 🔵 **Bleu** : Sauvegarder
- 🟣 **Violet** : Charger template
- 🔴 **Rouge** : Supprimer

## 📝 Workflow Détaillé

### Créer une Nouvelle Configuration

**1. Sélection du contexte**
```
Type de risque : Risque cyber
Famille de tiers : Prestataires de services
```

**2. Vérifier la disponibilité d'un template**
- Message vert = Template disponible
- Message bleu = Pas de template

**3A. Avec template**
```
Cliquer "Charger Template" 
→ Critères pré-remplis
→ Modifier si besoin
→ Sauvegarder
```

**3B. Sans template**
```
Cliquer "Nouvelle Grille"
→ Ajouter critères manuellement
→ Pour chaque critère :
   - Nom (ex: "Politique de sécurité IT")
   - Poids (ex: 30)
   - Commentaire (ex: "Existence d'une politique formalisée")
   - Guide notation (4 textes pour scores 0-3)
   - Sous-critères optionnels
→ Vérifier total = 100%
→ Sauvegarder
```

### Éditer une Configuration Existante

**1. Localiser la configuration**
- Section "Configurations Existantes" en bas de page
- Trouvez votre combinaison risque/famille

**2. Cliquer sur "Éditer"**
- La grille se charge avec les données existantes
- Les sous-critères sont automatiquement chargés

**3. Modifier**
- Changez les valeurs directement
- Ajoutez/supprimez des éléments

**4. Sauvegarder**
- Les modifications écrasent la configuration précédente

### Supprimer une Configuration

**1. Localiser la configuration**
**2. Cliquer sur "Supprimer"**
- Confirmation demandée
- Supprime tous les critères et sous-critères

## 💡 Bonnes Pratiques

### Pondération des Critères

✅ **À FAIRE** :
- Assurez-vous que le total = 100%
- Donnez plus de poids aux critères critiques
- Exemple type :
  ```
  Critère critique : 30%
  Critères importants : 25% chacun (×2)
  Critères secondaires : 10% chacun (×2)
  Total = 100%
  ```

❌ **À ÉVITER** :
- Poids trop équilibrés (tous à 20%) → perte de discrimination
- Poids trop déséquilibrés (un à 80%) → critère unique

### Rédaction des Guides de Notation

✅ **Score 0 (Critique)** : 
- Indiquez l'absence totale de contrôle
- Exemple : "Aucun document, absence totale de politique"

✅ **Score 1 (Élevé)** :
- Existence mais inefficacité
- Exemple : "Documents existants mais non appliqués"

✅ **Score 2 (Modéré)** :
- Présence et application basique
- Exemple : "Politique formalisée et diffusée"

✅ **Score 3 (Faible)** :
- Excellence et contrôle renforcé
- Exemple : "Politique robuste avec formation et audits réguliers"

### Organisation des Sous-critères

✅ **Structuration** :
- 2 à 5 sous-critères par critère
- Poids relatifs au poids du critère parent
- Exemple :
  ```
  Critère : Éthique (30%)
    - Sous-critère A (50% de 30 = 15% du total)
    - Sous-critère B (50% de 30 = 15% du total)
  ```

## 🔧 Utilisation Avancée

### Créer vos Propres Templates

Actuellement, les templates sont définis dans `js/criteres-templates.js`.

Pour ajouter un nouveau template :

```javascript
// Dans js/criteres-templates.js
const CRITERES_TEMPLATES = {
  'Votre Type de Risque': {
    'Votre Famille de Tiers': [
      {
        nom: 'Critère 1',
        poids: 40,
        commentaire: 'Description du critère',
        guide_notation: {
          0: 'Justification score 0',
          1: 'Justification score 1',
          2: 'Justification score 2',
          3: 'Justification score 3'
        },
        sous_criteres: [
          {
            nom: 'Sous-critère 1.1',
            poids: 60,
            commentaire: 'Description',
            guide_notation: { /* ... */ }
          }
        ]
      }
    ]
  }
}
```

### Stockage des Données

**Tables utilisées** :
- `criteres` : Critères principaux
- `sous_criteres` : Sous-critères liés aux critères parents

**Format du champ commentaire** :
```json
{
  "commentaire": "Texte descriptif",
  "guide_notation": {
    "0": "Justification score 0",
    "1": "Justification score 1",
    "2": "Justification score 2",
    "3": "Justification score 3"
  }
}
```

## 🎯 Impact sur les Cotations

### Avant le Paramétrage Grille

**Cotation manuelle** :
- Utilisateur attribue score 0-3
- Justification libre dans champ texte
- Risque d'incohérence entre évaluateurs

### Après le Paramétrage Grille

**Cotation guidée** :
- Utilisateur lit le guide de notation
- Comprend les critères de chaque score
- Justification alignée sur les standards
- Cohérence inter-évaluateurs

### Exemple Concret

**Critère** : "Code d'éthique formalisé"

**Sans guide** :
- Évaluateur A note 2 : "Code existant"
- Évaluateur B note 3 : "Code existant"
→ Incohérence

**Avec guide** :
```
0: Absence de code
1: Code générique non adapté
2: Code formalisé mais peu diffusé ← Évaluateurs A et B notent 2
3: Code personnalisé, diffusé et signé
```
→ Cohérence

## 📊 Reporting et Suivi

### Configurations Créées
- Visibles dans "Configurations Existantes"
- Format : "Risque / Famille"
- Nombre de critères affiché

### Réutilisation
- Une fois sauvegardée, la configuration est permanente
- Utilisable pour coter tous les tiers de la famille
- Éditable à tout moment

### Évolution
- Possibilité de créer plusieurs versions
- Actuellement : écrasement de la config existante
- Futur : versioning des configurations

## 🆘 FAQ & Dépannage

### Q : Le bouton "Charger Template" ne fonctionne pas
**R** : Vérifiez que vous avez sélectionné à la fois un type de risque ET une famille. Vérifiez aussi qu'un template existe pour cette combinaison (message vert).

### Q : Mon total ne fait pas 100%
**R** : Ajustez les poids des critères. Le badge orange/rouge vous indique l'écart. Vous pouvez sauvegarder quand même en confirmant.

### Q : Les sous-critères ne s'affichent pas
**R** : Cliquez sur le bouton "Voir sous-critères" ou "+ Sous-critère" pour afficher/ajouter.

### Q : Je ne vois pas mes configurations sauvegardées
**R** : Vérifiez que vous avez rechargé la page (F5) après sauvegarde. Les configurations apparaissent dans "Configurations Existantes".

### Q : Comment supprimer un sous-critère ?
**R** : Cliquez sur l'icône 🗑️ rouge à côté du sous-critère.

### Q : Les guides de notation sont-ils obligatoires ?
**R** : Non, mais fortement recommandés pour garantir la cohérence des cotations.

## 🎓 Ressources Complémentaires

### Documentations Connexes
- `README.md` : Vue d'ensemble TiersGuard
- `INSTRUCTIONS.md` : Guide utilisateur complet
- `QUICK-START.md` : Démarrage rapide
- `ARCHITECTURE.md` : Architecture technique

### Références Métier
- Loi Sapin II (anticorruption)
- RGPD (protection des données)
- ISO 27001 (sécurité de l'information)
- LCB-FT (lutte contre le blanchiment)

---

**💡 Astuce** : Commencez par utiliser les templates existants pour comprendre la logique de pondération et de guides de notation, puis créez vos propres configurations personnalisées.

**🛡️ TiersGuard - Paramétrage Expert pour Évaluations Cohérentes**
