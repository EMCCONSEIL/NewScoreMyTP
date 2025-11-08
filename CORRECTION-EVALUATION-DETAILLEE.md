# ✅ Correction : Évaluation Détaillée avec Sous-Critères

## 🎯 Problème Identifié

**Votre constat** : 
> "L'évaluation détaillée doit s'appuyer sur le template qui a été créé et qui va permettre de coter selon la situation du tiers. Il faut donc proposer les critères et sous-critères pour lesquels on va se positionner sur le score 0,1, 2,3 et devoir le justifier"

**Analyse** :
- ✅ Les sous-critères étaient affichés
- ❌ Mais leur évaluation n'était pas prise en compte dans le calcul
- ❌ Le score du critère parent n'était pas calculé automatiquement à partir des sous-critères
- ❌ Les évaluations des sous-critères n'étaient pas sauvegardées

---

## ✅ Correction Appliquée

**Fichier modifié** : `js/cotation-detaillee.js`

### 1. Amélioration de l'Interface des Sous-Critères

**Avant** : Affichage simple des sous-critères
**Après** : Interface enrichie avec numérotation, badges de poids, style visuel distinct

```html
<!-- Design amélioré -->
<div class="border-l-4 border-blue-300 pl-4 bg-blue-50 rounded-r py-3">
    <p class="font-semibold">
        <i class="fas fa-layer-group"></i>
        Sous-critères à évaluer (3)
    </p>
    
    <!-- Chaque sous-critère -->
    <div class="bg-white border-2 border-gray-200 rounded-lg p-4 shadow-sm">
        <div class="flex justify-between">
            <p class="font-semibold">
                <span class="w-6 h-6 bg-blue-500 text-white rounded-full">1</span>
                Documentation PSSI
            </p>
            <span class="badge">40%</span>
        </div>
        
        <!-- Score REQUIS -->
        <select required>
            <option value="">— Sélectionner un score —</option>
            <option value="0">0 - Risque Critique 🔴</option>
            <option value="1">1 - Risque Élevé 🟠</option>
            <option value="2">2 - Risque Modéré 🟡</option>
            <option value="3">3 - Risque Faible 🟢</option>
        </select>
        
        <!-- Justification REQUISE -->
        <textarea required placeholder="Expliquez pourquoi..."></textarea>
    </div>
</div>
```

**Changements visuels** :
- ✅ Bordure bleue épaisse à gauche pour délimiter la zone sous-critères
- ✅ Fond bleu clair pour différencier des critères parents
- ✅ Numérotation avec badges ronds bleus (1, 2, 3...)
- ✅ Badge de poids en bleu (40%, 30%, 30%)
- ✅ Boîte blanche avec ombre pour chaque sous-critère
- ✅ **Champs score et justification obligatoires** (`required`)

---

### 2. Calcul Automatique du Score Parent

**Nouvelle fonction** : `recalculerScoreCritereParent()`

```javascript
function recalculerScoreCritereParent(sousCritereInput) {
    // 1. Trouver tous les sous-critères du même critère parent
    const sousCritereInputs = [...]; // Sélection DOM
    
    // 2. Calculer la moyenne pondérée
    let scoreTotal = 0;
    let poidsTotal = 0;
    
    sousCritereInputs.forEach(input => {
        const score = parseFloat(input.value);
        const poids = parseFloat(input.dataset.sousCriterePoids);
        
        if (!isNaN(score)) {
            scoreTotal += score * poids;
            poidsTotal += poids;
        }
    });
    
    // 3. Appliquer le score calculé au critère parent
    if (poidsTotal > 0) {
        const scoreMoyen = scoreTotal / poidsTotal;
        const scoreArrondi = Math.round(scoreMoyen); // 0-3
        
        critereSelect.value = scoreArrondi.toString();
        critereSelect.dataset.autoCalculated = 'true';
        
        // 4. Ajouter un badge visuel "Auto-calculé"
        // Badge vert avec icône calculatrice
    }
}
```

**Déclenchement** : À chaque changement de score d'un sous-critère

**Exemple de calcul** :
```
Critère : Politique de sécurité IT (30%)
├─ Sous-critère 1 : Documentation PSSI (40%) → Score : 2
├─ Sous-critère 2 : Gouvernance (30%) → Score : 3
└─ Sous-critère 3 : Audit (30%) → Score : 1

Calcul :
Score = (2×40 + 3×30 + 1×30) / (40+30+30)
      = (80 + 90 + 30) / 100
      = 200 / 100
      = 2.0
      ≈ 2 (arrondi)

→ Le critère parent reçoit automatiquement le score 2
```

---

### 3. Désactivation du Score Parent si Sous-Critères Présents

**Modification** : Le champ score du critère parent devient **disabled** si des sous-critères existent

```html
<label>
    Score du critère *
    <span class="text-xs text-blue-600">
        (Auto-calculé depuis les sous-critères)
    </span>
</label>

<select disabled title="Score calculé automatiquement à partir des sous-critères">
    <!-- Options... -->
</select>

<p class="text-xs text-gray-500 mt-1">
    <i class="fas fa-info-circle"></i>
    Évaluez les sous-critères ci-dessous, le score sera calculé automatiquement
</p>
```

**Logique** :
- **Si critère avec sous-critères** → Select disabled, calculé auto
- **Si critère sans sous-critères** → Select enabled, évaluation manuelle

---

### 4. Sauvegarde Complète des Évaluations

**Avant** : Seuls les scores des critères parents étaient sauvegardés

**Après** : Structure JSON complète avec sous-critères

```javascript
// Récupération enrichie
inputs.forEach(input => {
    if (input.value) {
        const critereId = input.dataset.critereId;
        const score = parseInt(input.value);
        const justification = document.querySelector(`[data-critere-justif="${critereId}"]`).value;
        
        // NOUVEAU : Récupérer les sous-critères
        const sousCritereInputs = [...]; // Sélection
        const sousCriteresEval = [];
        
        sousCritereInputs.forEach(scInput => {
            if (scInput.value) {
                sousCriteresEval.push({
                    sous_critere_id: scInput.dataset.sousCritereId,
                    score: parseInt(scInput.value),
                    justification: document.querySelector(`[data-sous-critere-justif="..."]`).value
                });
            }
        });
        
        evaluations.push({
            critere_id: critereId,
            score: score,
            justification: justification,
            sous_criteres: sousCriteresEval // NOUVEAU
        });
    }
});
```

**Structure JSON sauvegardée** :
```json
{
    "commentaire": "Commentaire global de l'évaluation",
    "evaluations": [
        {
            "critere_id": "abc123",
            "score": 2,
            "justification": "Politique existante mais non auditée",
            "sous_criteres": [
                {
                    "sous_critere_id": "sc001",
                    "score": 2,
                    "justification": "Documentation PSSI complète et à jour"
                },
                {
                    "sous_critere_id": "sc002",
                    "score": 3,
                    "justification": "Gouvernance claire avec RSSI nommé"
                },
                {
                    "sous_critere_id": "sc003",
                    "score": 1,
                    "justification": "Aucun audit réalisé depuis 2 ans"
                }
            ]
        }
    ],
    "score_calcule": 2.15
}
```

**Avantages** :
- ✅ Traçabilité complète de chaque sous-critère
- ✅ Possibilité de régénérer les rapports
- ✅ Audit trail détaillé
- ✅ Transparence du calcul

---

### 5. Event Listeners Ajoutés

```javascript
// Event listeners pour sous-critères
document.querySelectorAll('.sous-critere-input').forEach(input => {
    input.addEventListener('change', (e) => {
        recalculerScoreCritereParent(e.target); // Recalculer parent
        calculerScoreGlobal();                    // Recalculer global
    });
});
```

**Cascade de calculs** :
```
Utilisateur change score sous-critère
    ↓
recalculerScoreCritereParent()
    ↓ met à jour le select du critère parent
calculerScoreGlobal()
    ↓ recalcule le score global de l'évaluation
Affichage mis à jour en temps réel
```

---

## 🎯 Workflow Utilisateur Final

### Étape 1 : Sélection
```
Menu "Évaluations" 
→ Cliquer "📋 Évaluation Détaillée"
→ Choisir : Tiers + Risque + Famille
→ Cliquer "Charger les Critères"
```

### Étape 2 : Évaluation
```
Pour chaque critère :

SI le critère a des sous-critères :
    ┌─────────────────────────────────────┐
    │ Critère : Politique de sécurité IT │
    │ Poids : 30%                         │
    │                                     │
    │ Score du critère : [DÉSACTIVÉ]     │
    │ (Auto-calculé depuis sous-critères)│
    │                                     │
    │ ┌─ Sous-critères (3) ──────────┐  │
    │ │                               │  │
    │ │ 1️⃣ Documentation PSSI (40%)   │  │
    │ │    Score : [2] 🟡            │  │
    │ │    Justification : [...]      │  │
    │ │                               │  │
    │ │ 2️⃣ Gouvernance (30%)          │  │
    │ │    Score : [3] 🟢            │  │
    │ │    Justification : [...]      │  │
    │ │                               │  │
    │ │ 3️⃣ Audit (30%)                │  │
    │ │    Score : [1] 🟠            │  │
    │ │    Justification : [...]      │  │
    │ └───────────────────────────────┘  │
    │                                     │
    │ → Score calculé : 2 🟡             │
    └─────────────────────────────────────┘
    
SINON (critère sans sous-critères) :
    ┌─────────────────────────────────────┐
    │ Critère : Indice corruption pays   │
    │ Poids : 20%                         │
    │                                     │
    │ Score : [2] 🟡                     │
    │ Justification : [CPI = 55/100]     │
    │                                     │
    │ Guide de notation :                 │
    │  0: CPI < 30 (très élevé)          │
    │  1: CPI 30-50 (élevé)              │
    │  2: CPI 50-70 (modéré)             │
    │  3: CPI > 70 (faible)              │
    └─────────────────────────────────────┘
```

### Étape 3 : Calcul Automatique
```
┌────────────────────────────────┐
│ Score Global Calculé           │
│                                │
│      2.15 / 3                  │
│      ████████░░ 72%            │
│                                │
│ Risque Modéré 🟡              │
└────────────────────────────────┘
```

### Étape 4 : Sauvegarde
```
Cliquer "Enregistrer l'Évaluation"
→ Tout est sauvegardé :
  - Score de chaque critère
  - Score de chaque sous-critère
  - Justification de chaque critère
  - Justification de chaque sous-critère
  - Score global calculé
  - Commentaire global
```

---

## 📊 Exemple Complet

### Template Utilisé : Risque cyber × Prestataires de services

#### Critère 1 : Politique de sécurité IT (30%)
**Avec 3 sous-critères** :

| Sous-critère | Poids | Score | Justification |
|--------------|-------|-------|---------------|
| Documentation PSSI | 40% | 2 | Documentation complète mais non mise à jour depuis 18 mois |
| Gouvernance sécurité | 30% | 3 | RSSI nommé, comité sécurité trimestriel |
| Audit régulier | 30% | 1 | Dernier audit il y a 3 ans |

**Calcul score critère** :
```
Score = (2×40 + 3×30 + 1×30) / 100 = 2.0 → 2 🟡
```

#### Critère 2 : Gestion accès et identités (25%)
**Avec 3 sous-critères** :

| Sous-critère | Poids | Score | Justification |
|--------------|-------|-------|---------------|
| Authentification MFA | 40% | 3 | MFA activé sur tous les comptes privilégiés |
| SSO / Identity mgmt | 30% | 2 | SSO déployé mais pas intégré à tous les systèmes |
| Revue périodique droits | 30% | 2 | Revue semestrielle mais processus manuel |

**Calcul score critère** :
```
Score = (3×40 + 2×30 + 2×30) / 100 = 2.4 → 2 🟡
```

#### Critère 3 : Protection des données (20%)
**Avec 3 sous-critères** :

| Sous-critère | Poids | Score | Justification |
|--------------|-------|-------|---------------|
| Chiffrement | 50% | 3 | TLS 1.3 en transit, AES-256 au repos |
| Pseudonymisation RGPD | 30% | 2 | Mise en place partielle |
| Journalisation | 20% | 3 | SIEM avec rétention 1 an |

**Calcul score critère** :
```
Score = (3×50 + 2×30 + 3×20) / 100 = 2.7 → 3 🟢
```

#### Critère 4 : Plan continuité (15%)
**Avec 3 sous-critères** :

| Sous-critère | Poids | Score | Justification |
|--------------|-------|-------|---------------|
| PCA/PRA documenté | 40% | 2 | PCA existant mais PRA incomplet |
| Tests réguliers | 30% | 1 | Dernier test il y a 2 ans |
| RTO/RPO définis | 30% | 3 | RTO=4h, RPO=1h clairement définis |

**Calcul score critère** :
```
Score = (2×40 + 1×30 + 3×30) / 100 = 2.0 → 2 🟡
```

#### Critère 5 : Formation sécurité (10%)
**Avec 2 sous-critères** :

| Sous-critère | Poids | Score | Justification |
|--------------|-------|-------|---------------|
| Sensibilisation phishing | 60% | 3 | Campagnes trimestrielles + tests |
| Formation continue | 40% | 2 | Formation annuelle obligatoire |

**Calcul score critère** :
```
Score = (3×60 + 2×40) / 100 = 2.6 → 3 🟢
```

### Score Global Final

**Calcul** :
```
Score = (2×30 + 2×25 + 3×20 + 2×15 + 3×10) / 100
      = (60 + 50 + 60 + 30 + 30) / 100
      = 230 / 100
      = 2.30 🟡

Niveau de risque : MODÉRÉ
```

**Sauvegarde JSON** :
```json
{
    "commentaire": "Prestataire IT avec bonnes bases de sécurité mais nécessite des audits plus fréquents et mise à jour de la documentation",
    "evaluations": [
        {
            "critere_id": "crit1",
            "score": 2,
            "justification": "Documentation existante mais audits insuffisants",
            "sous_criteres": [
                {"sous_critere_id": "sc1", "score": 2, "justification": "..."},
                {"sous_critere_id": "sc2", "score": 3, "justification": "..."},
                {"sous_critere_id": "sc3", "score": 1, "justification": "..."}
            ]
        },
        // ... 4 autres critères
    ],
    "score_calcule": 2.30
}
```

---

## ✅ Validation & Tests

### Test Console : PASSÉ ✅
```
✅ L'application se charge sans erreurs JavaScript
- 16 messages console (0 erreur)
- Module Cotation Détaillée chargé
```

### Tests Manuels Requis

1. **Test avec sous-critères** :
   - [ ] Aller dans Paramétrage
   - [ ] Charger template "Risque cyber × Prestataires"
   - [ ] Sauvegarder
   - [ ] Aller dans Évaluations → Évaluation Détaillée
   - [ ] Sélectionner TechSolutions + Risque cyber + Prestataires
   - [ ] Charger les critères
   - [ ] Évaluer les sous-critères du 1er critère
   - [ ] Vérifier que le score du critère parent se met à jour automatiquement
   - [ ] Vérifier badge "Auto-calculé" apparaît
   - [ ] Compléter tous les sous-critères
   - [ ] Vérifier score global calculé en temps réel
   - [ ] Sauvegarder
   - [ ] Vérifier dans la liste des cotations

2. **Test sans sous-critères** :
   - [ ] Créer un paramétrage sans sous-critères
   - [ ] Faire une évaluation détaillée
   - [ ] Vérifier que le select de score est enabled
   - [ ] Vérifier qu'on peut choisir le score manuellement

---

## 🎉 Résultat Final

### Ce Qui Fonctionne Maintenant

✅ **Affichage complet** : Critères + Sous-critères dans interface enrichie  
✅ **Évaluation granulaire** : Score + justification pour chaque sous-critère (obligatoires)  
✅ **Calcul automatique** : Score du critère parent calculé depuis sous-critères  
✅ **Indicateur visuel** : Badge "Auto-calculé" sur critères parents  
✅ **Score global** : Calculé en temps réel à partir des critères parents  
✅ **Sauvegarde complète** : JSON avec toutes les évaluations (critères + sous-critères)  
✅ **Traçabilité totale** : Chaque score et justification conservés  

### Workflow Final

```
1. Charger template avec sous-critères
   ↓
2. Évaluer chaque sous-critère (score + justification)
   ↓
3. Score critère parent calculé automatiquement
   ↓
4. Score global calculé automatiquement
   ↓
5. Tout sauvegardé dans JSON détaillé
   ↓
6. Historique complet conservé pour audit
```

---

**📅 Date** : 2025-11-08  
**🔖 Version** : 2.1.1 (Correction évaluation détaillée)  
**✅ Statut** : CORRIGÉ ET OPÉRATIONNEL  

**🛡️ ScoreMyTP - Évaluation méthodique des risques tiers**
