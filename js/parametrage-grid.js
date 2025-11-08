// Module de gestion grille de paramétrage des critères

let currentGridData = {
    risque: '',
    famille: '',
    criteres: []
};

// Render enhanced parametrage section
function renderParametrageEnhanced() {
    const section = document.getElementById('parametrage-section');
    if (!section) return;
    
    section.innerHTML = `
        <div class="space-y-6">
            <!-- Aide contextuelle -->
            <div class="bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl shadow-lg p-6">
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <h3 class="text-xl font-bold mb-2">🆕 Nouvelle Interface Grille de Paramétrage</h3>
                        <div class="space-y-2 text-sm text-purple-100">
                            <p><strong>✨ Saisie unifiée :</strong> Tous les critères et sous-critères dans une seule vue</p>
                            <p><strong>📋 Templates pré-configurés :</strong> 4 configurations expertes prêtes à l'emploi</p>
                            <p><strong>📝 Guides de notation :</strong> Justifications détaillées pour chaque score (0-3)</p>
                            <p><strong>⚖️ Validation auto :</strong> Badge coloré pour vérifier que le total = 100%</p>
                        </div>
                        <div class="mt-3">
                            <a href="PARAMETRAGE-GUIDE.md" target="_blank" class="inline-block px-4 py-2 bg-white text-purple-600 rounded-lg text-sm font-semibold hover:bg-purple-50 transition">
                                📖 Consulter le Guide Complet
                            </a>
                        </div>
                    </div>
                    <button onclick="this.closest('.bg-gradient-to-r').remove()" class="text-white hover:text-purple-200 ml-4">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
            </div>
        
            <!-- Header avec sélection risque/famille -->
            <div class="bg-white rounded-xl shadow-md p-6">
                <h3 class="text-xl font-semibold text-gray-800 mb-4">Configuration des Critères d'Évaluation</h3>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Type de risque *</label>
                        <select id="param-risque" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <option value="">Sélectionner...</option>
                            ${APP_CONFIG.TYPES_RISQUES.map(r => `<option value="${r}">${r}</option>`).join('')}
                        </select>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Famille de tiers *</label>
                        <select id="param-famille" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <option value="">Sélectionner...</option>
                            ${APP_CONFIG.FAMILLES_TIERS.map(f => `<option value="${f}">${f}</option>`).join('')}
                        </select>
                    </div>
                    
                    <div class="flex items-end space-x-2">
                        <button onclick="chargerTemplate()" class="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                            <i class="fas fa-magic mr-2"></i>Charger Template
                        </button>
                        <button onclick="nouvelleGrille()" class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                            <i class="fas fa-plus mr-2"></i>Nouvelle Grille
                        </button>
                    </div>
                </div>
                
                <div id="info-selection" class="bg-blue-50 border-l-4 border-blue-500 p-4 hidden">
                    <p class="text-sm text-blue-700">
                        <i class="fas fa-info-circle mr-2"></i>
                        <span id="info-text"></span>
                    </p>
                </div>
            </div>

            <!-- Grille de saisie -->
            <div id="grille-container" class="hidden">
                <div class="bg-white rounded-xl shadow-md p-6">
                    <div class="flex justify-between items-center mb-4">
                        <h4 class="text-lg font-semibold text-gray-800">
                            Grille de Critères et Sous-critères
                        </h4>
                        <div class="space-x-2">
                            <button onclick="ajouterCritere()" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm">
                                <i class="fas fa-plus mr-2"></i>Ajouter Critère
                            </button>
                            <button onclick="sauvegarderGrille()" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm">
                                <i class="fas fa-save mr-2"></i>Sauvegarder Tout
                            </button>
                        </div>
                    </div>
                    
                    <div id="criteres-grid" class="space-y-4">
                        <!-- Critères will be rendered here -->
                    </div>
                </div>
            </div>

            <!-- Liste des configurations existantes -->
            <div class="bg-white rounded-xl shadow-md p-6">
                <h4 class="text-lg font-semibold text-gray-800 mb-4">Configurations Existantes</h4>
                <div id="configurations-list">
                    <!-- Existing configurations will be rendered here -->
                </div>
            </div>
        </div>
    `;
    
    // Setup event listeners
    document.getElementById('param-risque').addEventListener('change', updateInfoSelection);
    document.getElementById('param-famille').addEventListener('change', updateInfoSelection);
    
    // Load existing configurations
    renderConfigurationsList();
}

// Update info selection
function updateInfoSelection() {
    const risque = document.getElementById('param-risque').value;
    const famille = document.getElementById('param-famille').value;
    const infoDiv = document.getElementById('info-selection');
    const infoText = document.getElementById('info-text');
    
    if (risque && famille) {
        infoDiv.classList.remove('hidden');
        const hasTemplate = CRITERES_TEMPLATES[risque] && CRITERES_TEMPLATES[risque][famille];
        if (hasTemplate) {
            infoText.textContent = `Template disponible pour ${risque} / ${famille}. Cliquez sur "Charger Template" pour l'utiliser.`;
            infoDiv.classList.remove('bg-blue-50', 'border-blue-500');
            infoDiv.classList.add('bg-green-50', 'border-green-500');
            infoText.classList.remove('text-blue-700');
            infoText.classList.add('text-green-700');
        } else {
            infoText.textContent = `Aucun template disponible. Cliquez sur "Nouvelle Grille" pour créer une configuration personnalisée.`;
            infoDiv.classList.remove('bg-green-50', 'border-green-500');
            infoDiv.classList.add('bg-blue-50', 'border-blue-500');
            infoText.classList.remove('text-green-700');
            infoText.classList.add('text-blue-700');
        }
    } else {
        infoDiv.classList.add('hidden');
    }
}

// Charger template
function chargerTemplate() {
    const risque = document.getElementById('param-risque').value;
    const famille = document.getElementById('param-famille').value;
    
    if (!risque || !famille) {
        alert('Veuillez sélectionner un type de risque et une famille');
        return;
    }
    
    const template = CRITERES_TEMPLATES[risque]?.[famille];
    if (!template) {
        alert('Aucun template disponible pour cette combinaison');
        return;
    }
    
    currentGridData = {
        risque,
        famille,
        criteres: JSON.parse(JSON.stringify(template)) // Deep copy
    };
    
    afficherGrille();
}

// Nouvelle grille vide
function nouvelleGrille() {
    const risque = document.getElementById('param-risque').value;
    const famille = document.getElementById('param-famille').value;
    
    if (!risque || !famille) {
        alert('Veuillez sélectionner un type de risque et une famille');
        return;
    }
    
    currentGridData = {
        risque,
        famille,
        criteres: []
    };
    
    afficherGrille();
}

// Afficher la grille
function afficherGrille() {
    document.getElementById('grille-container').classList.remove('hidden');
    renderGrilleCriteres();
}

// Render grille critères
function renderGrilleCriteres() {
    const container = document.getElementById('criteres-grid');
    if (!container) return;
    
    if (currentGridData.criteres.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-table text-4xl mb-2"></i>
                <p>Aucun critère. Cliquez sur "Ajouter Critère" pour commencer.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = currentGridData.criteres.map((critere, critereIndex) => `
        <div class="border border-gray-200 rounded-lg overflow-hidden">
            <!-- Header Critère -->
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4">
                <div class="flex items-start justify-between">
                    <div class="flex-1 grid grid-cols-12 gap-4">
                        <div class="col-span-4">
                            <label class="block text-xs font-medium text-blue-100 mb-1">Nom du Critère *</label>
                            <input type="text" 
                                   value="${critere.nom || ''}" 
                                   onchange="updateCritere(${critereIndex}, 'nom', this.value)"
                                   class="w-full px-3 py-2 bg-white text-gray-900 rounded border-0 text-sm"
                                   placeholder="Ex: Éthique et intégrité">
                        </div>
                        <div class="col-span-2">
                            <label class="block text-xs font-medium text-blue-100 mb-1">Poids % *</label>
                            <input type="number" 
                                   value="${critere.poids || 0}" 
                                   onchange="updateCritere(${critereIndex}, 'poids', parseInt(this.value))"
                                   min="0" max="100"
                                   class="w-full px-3 py-2 bg-white text-gray-900 rounded border-0 text-sm"
                                   placeholder="0-100">
                        </div>
                        <div class="col-span-6">
                            <label class="block text-xs font-medium text-blue-100 mb-1">Commentaire</label>
                            <input type="text" 
                                   value="${critere.commentaire || ''}" 
                                   onchange="updateCritere(${critereIndex}, 'commentaire', this.value)"
                                   class="w-full px-3 py-2 bg-white text-gray-900 rounded border-0 text-sm"
                                   placeholder="Description du critère">
                        </div>
                    </div>
                    <button onclick="supprimerCritere(${critereIndex})" 
                            class="ml-4 text-white hover:text-red-200 transition">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            
            <!-- Guide de notation -->
            <div class="bg-gray-50 p-4 border-b border-gray-200">
                <label class="block text-xs font-medium text-gray-700 mb-2">
                    <i class="fas fa-book mr-1"></i>Guide de Notation (aide à la cotation)
                </label>
                <div class="grid grid-cols-4 gap-2">
                    ${[0, 1, 2, 3].map(score => `
                        <div>
                            <label class="block text-xs font-semibold mb-1 ${
                                score === 0 ? 'text-red-600' :
                                score === 1 ? 'text-orange-600' :
                                score === 2 ? 'text-yellow-600' : 'text-green-600'
                            }">
                                Score ${score} ${
                                    score === 0 ? '(Critique)' :
                                    score === 1 ? '(Élevé)' :
                                    score === 2 ? '(Modéré)' : '(Faible)'
                                }
                            </label>
                            <textarea 
                                onchange="updateGuideNotation(${critereIndex}, ${score}, this.value)"
                                rows="2"
                                class="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                                placeholder="Quand donner ${score}?">${critere.guide_notation?.[score] || ''}</textarea>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Sous-critères -->
            <div class="p-4">
                <div class="flex justify-between items-center mb-3">
                    <h5 class="text-sm font-semibold text-gray-700">
                        <i class="fas fa-list-ul mr-2"></i>Sous-critères
                    </h5>
                    <button onclick="ajouterSousCritere(${critereIndex})" 
                            class="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition">
                        <i class="fas fa-plus mr-1"></i>Ajouter
                    </button>
                </div>
                
                ${!critere.sous_criteres || critere.sous_criteres.length === 0 ? 
                    '<p class="text-xs text-gray-500 text-center py-2">Aucun sous-critère</p>' :
                    critere.sous_criteres.map((sc, scIndex) => `
                        <div class="bg-white border border-gray-200 rounded mb-2 p-3">
                            <div class="grid grid-cols-12 gap-3">
                                <div class="col-span-4">
                                    <label class="block text-xs font-medium text-gray-600 mb-1">Nom *</label>
                                    <input type="text" 
                                           value="${sc.nom || ''}"
                                           onchange="updateSousCritere(${critereIndex}, ${scIndex}, 'nom', this.value)"
                                           class="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                                           placeholder="Ex: Code d'éthique formalisé">
                                </div>
                                <div class="col-span-2">
                                    <label class="block text-xs font-medium text-gray-600 mb-1">Poids % *</label>
                                    <input type="number" 
                                           value="${sc.poids || 0}"
                                           onchange="updateSousCritere(${critereIndex}, ${scIndex}, 'poids', parseInt(this.value))"
                                           min="0" max="100"
                                           class="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                                           placeholder="0-100">
                                </div>
                                <div class="col-span-5">
                                    <label class="block text-xs font-medium text-gray-600 mb-1">Commentaire</label>
                                    <input type="text" 
                                           value="${sc.commentaire || ''}"
                                           onchange="updateSousCritere(${critereIndex}, ${scIndex}, 'commentaire', this.value)"
                                           class="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                                           placeholder="Description du sous-critère">
                                </div>
                                <div class="col-span-1 flex items-end">
                                    <button onclick="supprimerSousCritere(${critereIndex}, ${scIndex})"
                                            class="w-full px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                            
                            <!-- Guide notation sous-critère -->
                            <div class="mt-2 pt-2 border-t border-gray-100">
                                <label class="block text-xs font-medium text-gray-600 mb-1">Guide notation sous-critère</label>
                                <div class="grid grid-cols-4 gap-1">
                                    ${[0, 1, 2, 3].map(score => `
                                        <textarea 
                                            onchange="updateSousCritereGuide(${critereIndex}, ${scIndex}, ${score}, this.value)"
                                            rows="1"
                                            class="w-full px-1 py-1 text-xs border border-gray-200 rounded focus:ring-1 focus:ring-blue-500"
                                            placeholder="Score ${score}">${sc.guide_notation?.[score] || ''}</textarea>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    `).join('')
                }
            </div>
        </div>
    `).join('');
    
    // Calculer et afficher total poids
    calculerTotalPoids();
}

// Update functions
function updateCritere(index, field, value) {
    currentGridData.criteres[index][field] = value;
    if (field === 'poids') calculerTotalPoids();
}

function updateGuideNotation(critereIndex, score, value) {
    if (!currentGridData.criteres[critereIndex].guide_notation) {
        currentGridData.criteres[critereIndex].guide_notation = {};
    }
    currentGridData.criteres[critereIndex].guide_notation[score] = value;
}

function updateSousCritere(critereIndex, scIndex, field, value) {
    currentGridData.criteres[critereIndex].sous_criteres[scIndex][field] = value;
}

function updateSousCritereGuide(critereIndex, scIndex, score, value) {
    const sc = currentGridData.criteres[critereIndex].sous_criteres[scIndex];
    if (!sc.guide_notation) sc.guide_notation = {};
    sc.guide_notation[score] = value;
}

// Ajouter/Supprimer
function ajouterCritere() {
    currentGridData.criteres.push({
        nom: '',
        poids: 0,
        commentaire: '',
        guide_notation: {},
        sous_criteres: []
    });
    renderGrilleCriteres();
}

function supprimerCritere(index) {
    if (confirm('Supprimer ce critère et tous ses sous-critères ?')) {
        currentGridData.criteres.splice(index, 1);
        renderGrilleCriteres();
    }
}

function ajouterSousCritere(critereIndex) {
    if (!currentGridData.criteres[critereIndex].sous_criteres) {
        currentGridData.criteres[critereIndex].sous_criteres = [];
    }
    currentGridData.criteres[critereIndex].sous_criteres.push({
        nom: '',
        poids: 0,
        commentaire: '',
        guide_notation: {}
    });
    renderGrilleCriteres();
}

function supprimerSousCritere(critereIndex, scIndex) {
    if (confirm('Supprimer ce sous-critère ?')) {
        currentGridData.criteres[critereIndex].sous_criteres.splice(scIndex, 1);
        renderGrilleCriteres();
    }
}

// Calculer total poids
function calculerTotalPoids() {
    const total = currentGridData.criteres.reduce((sum, c) => sum + (c.poids || 0), 0);
    const container = document.getElementById('criteres-grid');
    if (!container) return;
    
    let badge = container.querySelector('.total-poids-badge');
    if (!badge) {
        badge = document.createElement('div');
        badge.className = 'total-poids-badge fixed bottom-24 right-6 px-4 py-2 rounded-lg shadow-lg text-white font-bold text-sm';
        container.appendChild(badge);
    }
    
    badge.textContent = `Total: ${total}%`;
    badge.className = 'total-poids-badge fixed bottom-24 right-6 px-4 py-2 rounded-lg shadow-lg text-white font-bold text-sm ' + 
        (total === 100 ? 'bg-green-600' : total > 100 ? 'bg-red-600' : 'bg-orange-600');
}

// Sauvegarder grille
async function sauvegarderGrille() {
    // Validation
    if (currentGridData.criteres.length === 0) {
        alert('Ajoutez au moins un critère');
        return;
    }
    
    const total = currentGridData.criteres.reduce((sum, c) => sum + (c.poids || 0), 0);
    if (total !== 100) {
        if (!confirm(`Le total des poids est ${total}% (doit être 100%). Continuer quand même ?`)) {
            return;
        }
    }
    
    // Sauvegarder chaque critère
    try {
        for (const critere of currentGridData.criteres) {
            if (!critere.nom) {
                alert('Tous les critères doivent avoir un nom');
                return;
            }
            
            // Combine commentaire et guide_notation dans un objet JSON
            const metadataJSON = JSON.stringify({
                commentaire: critere.commentaire || '',
                guide_notation: critere.guide_notation || {}
            });
            
            const critereData = {
                risque: currentGridData.risque,
                famille: currentGridData.famille,
                nom: critere.nom,
                poids: critere.poids,
                commentaire: metadataJSON
            };
            
            const critereResponse = await fetch('tables/criteres', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(critereData)
            });
            
            const critereCreated = await critereResponse.json();
            const critereId = critereCreated.id;
            
            // Sauvegarder sous-critères si présents
            if (critere.sous_criteres && critere.sous_criteres.length > 0) {
                for (const sousCritere of critere.sous_criteres) {
                    if (!sousCritere.nom) continue; // Skip empty sub-criteria
                    
                    // Combine commentaire et guide_notation dans un objet JSON
                    const sousMetadataJSON = JSON.stringify({
                        commentaire: sousCritere.commentaire || '',
                        guide_notation: sousCritere.guide_notation || {}
                    });
                    
                    const sousCritereData = {
                        critere_id: critereId,
                        nom: sousCritere.nom,
                        poids: sousCritere.poids || 0,
                        commentaire: sousMetadataJSON
                    };
                    
                    await fetch('tables/sous_criteres', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(sousCritereData)
                    });
                }
            }
        }
        
        alert('Configuration sauvegardée avec succès !');
        await loadAllData();
        renderConfigurationsList();
        
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la sauvegarde');
    }
}

// Render configurations list
function renderConfigurationsList() {
    const container = document.getElementById('configurations-list');
    if (!container) return;
    
    // Group by risque/famille
    const grouped = {};
    state.criteres.forEach(c => {
        const key = `${c.risque}|${c.famille}`;
        if (!grouped[key]) {
            grouped[key] = { risque: c.risque, famille: c.famille, criteres: [] };
        }
        grouped[key].criteres.push(c);
    });
    
    if (Object.keys(grouped).length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">Aucune configuration enregistrée</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="space-y-3">
            ${Object.values(grouped).map(config => `
                <div class="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                    <div class="flex justify-between items-start">
                        <div>
                            <h5 class="font-semibold text-gray-800">${config.risque}</h5>
                            <p class="text-sm text-gray-600">${config.famille}</p>
                            <p class="text-xs text-gray-500 mt-1">${config.criteres.length} critère(s)</p>
                        </div>
                        <div class="space-x-2">
                            <button onclick="editerConfiguration('${config.risque}', '${config.famille}')" 
                                    class="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                                <i class="fas fa-edit mr-1"></i>Éditer
                            </button>
                            <button onclick="supprimerConfiguration('${config.risque}', '${config.famille}')"
                                    class="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600">
                                <i class="fas fa-trash mr-1"></i>Supprimer
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Éditer configuration
function editerConfiguration(risque, famille) {
    document.getElementById('param-risque').value = risque;
    document.getElementById('param-famille').value = famille;
    updateInfoSelection();
    
    // Charger les critères existants
    const criteres = state.criteres.filter(c => c.risque === risque && c.famille === famille);
    
    currentGridData = {
        risque,
        famille,
        criteres: criteres.map(c => {
            // Parse le commentaire qui contient à la fois commentaire et guide_notation
            let metadata = { commentaire: '', guide_notation: {} };
            try {
                metadata = JSON.parse(c.commentaire || '{}');
                // Si c'est un string simple (ancien format), on le garde tel quel
                if (typeof metadata !== 'object') {
                    metadata = { commentaire: c.commentaire, guide_notation: {} };
                }
            } catch (e) {
                // Si le parsing échoue, c'est probablement un commentaire simple
                metadata = { commentaire: c.commentaire, guide_notation: {} };
            }
            
            // Charger les sous-critères associés
            const sousCriteres = state.sous_criteres
                .filter(sc => sc.critere_id === c.id)
                .map(sc => {
                    let scMetadata = { commentaire: '', guide_notation: {} };
                    try {
                        scMetadata = JSON.parse(sc.commentaire || '{}');
                        if (typeof scMetadata !== 'object') {
                            scMetadata = { commentaire: sc.commentaire, guide_notation: {} };
                        }
                    } catch (e) {
                        scMetadata = { commentaire: sc.commentaire, guide_notation: {} };
                    }
                    
                    return {
                        nom: sc.nom,
                        poids: sc.poids,
                        commentaire: scMetadata.commentaire || '',
                        guide_notation: scMetadata.guide_notation || {}
                    };
                });
            
            return {
                nom: c.nom,
                poids: c.poids,
                commentaire: metadata.commentaire || '',
                guide_notation: metadata.guide_notation || {},
                sous_criteres: sousCriteres
            };
        })
    };
    
    afficherGrille();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Supprimer configuration
async function supprimerConfiguration(risque, famille) {
    if (!confirm(`Supprimer tous les critères pour ${risque} / ${famille} ?`)) return;
    
    try {
        const criteres = state.criteres.filter(c => c.risque === risque && c.famille === famille);
        for (const critere of criteres) {
            await fetch(`tables/criteres/${critere.id}`, { method: 'DELETE' });
        }
        
        await loadAllData();
        renderConfigurationsList();
        alert('Configuration supprimée');
        
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
    }
}
