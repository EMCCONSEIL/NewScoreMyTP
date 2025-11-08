/**
 * ScoreMyTP - Module d'Évaluation Détaillée par Critères
 * Évaluation basée sur les paramétrages risque/famille configurés
 */

console.log('📊 Module Cotation Détaillée chargé');

/**
 * Ouvre le modal d'évaluation détaillée basé sur les critères paramétrés
 * @param {string|null} tiersId - ID du tiers à évaluer (optionnel pour pré-sélection)
 */
async function openCotationDetaillee(tiersId = null) {
    const tiersOptions = state.tiers.map(t => 
        `<option value="${t.id}" ${tiersId === t.id ? 'selected' : ''}>${t.nom} (${t.famille_principale})</option>`
    ).join('');
    
    const modalHTML = `
        <div id="cotation-detaillee-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
            <div class="bg-white rounded-xl max-w-6xl w-full my-8 fade-in shadow-2xl">
                <!-- Header -->
                <div class="gradient-primary text-white px-8 py-6 rounded-t-xl">
                    <h3 class="text-2xl font-bold flex items-center">
                        <i class="fas fa-clipboard-check mr-3"></i>
                        Nouvelle Évaluation Détaillée
                    </h3>
                    <p class="text-blue-100 mt-2">Évaluation basée sur les critères paramétrés pour le couple risque/famille</p>
                </div>

                <!-- Form -->
                <form id="cotation-detaillee-form" class="p-8">
                    <!-- Étape 1 : Sélection Tiers/Risque/Famille -->
                    <div id="step-selection" class="space-y-4">
                        <h4 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-cog mr-2 text-blue-600"></i>
                            Étape 1 : Sélection du Tiers et du Type d'Évaluation
                        </h4>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Tiers à évaluer *</label>
                                <select id="tiers-select" name="tiers_id" required 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Sélectionner un tiers...</option>
                                    ${tiersOptions}
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Type de risque *</label>
                                <select id="risque-select" name="risque" required 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Sélectionner...</option>
                                    ${APP_CONFIG.TYPES_RISQUES.map(r => `<option value="${r}">${r}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Famille de tiers *</label>
                                <select id="famille-select" name="famille" required 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Sélectionner...</option>
                                    ${APP_CONFIG.FAMILLES_TIERS.map(f => `<option value="${f}">${f}</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div class="mt-4">
                            <button type="button" id="btn-charger-criteres" 
                                class="gradient-primary text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-lg">
                                <i class="fas fa-arrow-right mr-2"></i>Charger les Critères d'Évaluation
                            </button>
                        </div>

                        <div id="msg-info" class="hidden mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <p class="text-sm text-blue-800"><i class="fas fa-info-circle mr-2"></i>Informations sur la configuration</p>
                        </div>
                    </div>

                    <!-- Étape 2 : Évaluation par Critères (caché au départ) -->
                    <div id="step-evaluation" class="hidden space-y-6 mt-6">
                        <h4 class="text-lg font-bold text-gray-800 mb-4 flex items-center border-t pt-6">
                            <i class="fas fa-tasks mr-2 text-blue-600"></i>
                            Étape 2 : Évaluation des Critères
                        </h4>

                        <!-- Zone dynamique pour afficher les critères -->
                        <div id="criteres-container" class="space-y-4">
                            <!-- Les critères seront injectés ici dynamiquement -->
                        </div>

                        <!-- Score calculé -->
                        <div class="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 mt-6">
                            <div class="flex justify-between items-center">
                                <div>
                                    <h5 class="text-lg font-bold text-gray-800">Score Global Calculé</h5>
                                    <p class="text-sm text-gray-600">Basé sur la pondération des critères</p>
                                </div>
                                <div class="text-right">
                                    <div id="score-global" class="text-4xl font-bold text-blue-600">-</div>
                                    <div id="score-label" class="text-sm text-gray-600 mt-1">/ 3</div>
                                </div>
                            </div>
                            <div class="mt-4">
                                <div class="w-full bg-gray-200 rounded-full h-3">
                                    <div id="score-bar" class="h-3 rounded-full transition-all duration-500" style="width: 0%;"></div>
                                </div>
                            </div>
                        </div>

                        <!-- Commentaire global -->
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Commentaire Global</label>
                            <textarea name="details" rows="3" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                placeholder="Observations, points d'attention, recommandations..."></textarea>
                        </div>
                    </div>

                    <!-- Footer Actions -->
                    <div class="flex justify-between items-center pt-6 border-t border-gray-200 mt-6">
                        <button type="button" onclick="closeModal('cotation-detaillee-modal')" 
                            class="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition">
                            <i class="fas fa-times mr-2"></i>Annuler
                        </button>
                        <button type="submit" id="btn-save-cotation" class="hidden gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-lg">
                            <i class="fas fa-save mr-2"></i>Enregistrer l'Évaluation
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modals-container').innerHTML = modalHTML;

    // Event: Charger les critères
    document.getElementById('btn-charger-criteres').addEventListener('click', async () => {
        const tiersId = document.getElementById('tiers-select').value;
        const risque = document.getElementById('risque-select').value;
        const famille = document.getElementById('famille-select').value;

        if (!tiersId || !risque || !famille) {
            alert('⚠️ Veuillez sélectionner un tiers, un type de risque et une famille.');
            return;
        }

        await chargerCriteresPourEvaluation(risque, famille);
    });

    // Event: Soumission du formulaire
    document.getElementById('cotation-detaillee-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await sauvegarderCotationDetaillee(e.target);
    });

    // Auto-charger si tiers pré-sélectionné
    if (tiersId) {
        const tier = state.tiers.find(t => t.id === tiersId);
        if (tier && tier.famille_principale) {
            document.getElementById('famille-select').value = tier.famille_principale;
        }
    }
}

/**
 * Charge les critères d'évaluation pour un couple risque/famille
 */
async function chargerCriteresPourEvaluation(risque, famille) {
    const msgInfo = document.getElementById('msg-info');
    let criteresConfig = [];
    let sourceType = 'base'; // 'base' ou 'template'
    
    // ÉTAPE 1 : Récupérer les critères configurés depuis la base de données
    const criteresEnBase = state.criteres.filter(c => 
        c.risque === risque && c.famille === famille
    );

    if (criteresEnBase.length > 0) {
        // Critères trouvés en base
        sourceType = 'base';
        criteresConfig = criteresEnBase;
        
        msgInfo.className = 'mt-4 p-4 bg-green-50 border border-green-200 rounded-lg';
        msgInfo.innerHTML = `
            <p class="text-sm text-green-800">
                <i class="fas fa-check-circle mr-2"></i>
                <strong>${criteresConfig.length} critère(s) chargé(s)</strong> depuis votre paramétrage 
                <strong>${risque}</strong> × <strong>${famille}</strong>.
            </p>
        `;
        msgInfo.classList.remove('hidden');
    } else {
        // ÉTAPE 2 : Pas de critères en base, chercher dans les templates
        if (typeof CRITERES_TEMPLATES !== 'undefined' && 
            CRITERES_TEMPLATES[risque] && 
            CRITERES_TEMPLATES[risque][famille]) {
            
            sourceType = 'template';
            const templateCriteres = CRITERES_TEMPLATES[risque][famille];
            
            // Convertir le format template en format critères
            criteresConfig = templateCriteres.map(c => ({
                id: `template-${Math.random().toString(36).substr(2, 9)}`,
                nom: c.nom,
                poids: c.poids,
                commentaire: c.commentaire,
                guide_notation: c.guide_notation || {},
                sous_criteres: (c.sous_criteres || []).map(sc => ({
                    id: `template-sc-${Math.random().toString(36).substr(2, 9)}`,
                    nom: sc.nom,
                    poids: sc.poids,
                    commentaire: sc.commentaire || ''
                }))
            }));
            
            msgInfo.className = 'mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg';
            msgInfo.innerHTML = `
                <p class="text-sm text-blue-800">
                    <i class="fas fa-lightbulb mr-2"></i>
                    <strong>${criteresConfig.length} critère(s) chargé(s) depuis le template expert</strong> pour 
                    <strong>${risque}</strong> × <strong>${famille}</strong>.
                    <br>
                    <span class="text-xs mt-1 block">💡 Ces critères ne sont pas encore sauvegardés. Pour les réutiliser, allez dans "Paramétrage" et créez la configuration.</span>
                </p>
            `;
            msgInfo.classList.remove('hidden');
        } else {
            // ÉTAPE 3 : Ni base ni template trouvé
            msgInfo.className = 'mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg';
            msgInfo.innerHTML = `
                <p class="text-sm text-orange-800">
                    <i class="fas fa-exclamation-triangle mr-2"></i>
                    <strong>Aucun paramétrage ni template trouvé</strong> pour le couple 
                    <strong>${risque}</strong> × <strong>${famille}</strong>.
                    <br><br>
                    Vous pouvez :
                    <ul class="list-disc list-inside ml-4 mt-2">
                        <li>Aller dans <strong>"Paramétrage"</strong> pour créer une configuration</li>
                        <li>Charger un template pré-configuré si disponible pour un autre couple</li>
                        <li>Ou utiliser l'évaluation simple (score global sans critères détaillés)</li>
                    </ul>
                </p>
                <button type="button" onclick="closeModal('cotation-detaillee-modal'); openCotationModal();" 
                    class="mt-3 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
                    <i class="fas fa-arrow-right mr-2"></i>Basculer vers Évaluation Simple
                </button>
            `;
            msgInfo.classList.remove('hidden');
            return;
        }
    }

    // ÉTAPE 4 : Traiter les critères chargés

    // Récupérer les sous-critères pour chaque critère
    const criteresAvecSousCriteres = await Promise.all(
        criteresConfig.map(async (critere) => {
            let sousCriteres = [];
            let guideNotation = {};
            
            if (sourceType === 'template') {
                // Template : sous-critères et guides déjà présents
                sousCriteres = critere.sous_criteres || [];
                guideNotation = critere.guide_notation || {};
            } else {
                // Base de données : récupérer sous-critères et parser commentaire
                sousCriteres = state.sous_criteres.filter(sc => sc.critere_id === critere.id);
                
                // Parser le commentaire pour extraire le guide_notation si présent
                try {
                    if (critere.commentaire) {
                        const parsed = JSON.parse(critere.commentaire);
                        guideNotation = parsed.guide_notation || {};
                    }
                } catch (e) {
                    // Commentaire texte simple, pas de guide
                    guideNotation = {};
                }
            }

            return {
                ...critere,
                sous_criteres: sousCriteres,
                guide_notation: guideNotation
            };
        })
    );

    // Afficher les critères
    renderCriteresEvaluation(criteresAvecSousCriteres);

    // Afficher l'étape 2
    document.getElementById('step-evaluation').classList.remove('hidden');
    document.getElementById('btn-save-cotation').classList.remove('hidden');

    // Scroll vers l'étape 2
    document.getElementById('step-evaluation').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Affiche les critères à évaluer
 */
function renderCriteresEvaluation(criteres) {
    const container = document.getElementById('criteres-container');
    
    container.innerHTML = criteres.map((critere, index) => {
        const hasGuide = Object.keys(critere.guide_notation).length > 0;
        
        return `
            <div class="border border-gray-200 rounded-lg p-5 bg-gray-50 hover:shadow-md transition">
                <div class="flex justify-between items-start mb-3">
                    <div class="flex-1">
                        <h5 class="font-bold text-gray-800 text-lg">${index + 1}. ${critere.nom}</h5>
                        <p class="text-sm text-gray-600 mt-1">Poids : ${critere.poids}%</p>
                        ${critere.sous_criteres.length > 0 ? `
                            <p class="text-xs text-blue-600 mt-1">
                                <i class="fas fa-layer-group mr-1"></i>
                                ${critere.sous_criteres.length} sous-critère(s)
                            </p>
                        ` : ''}
                    </div>
                </div>

                <!-- Score du critère -->
                <div class="mb-3">
                    <label class="block text-gray-700 font-medium mb-2">
                        Score du critère *
                        ${critere.sous_criteres.length > 0 ? '<span class="text-xs text-blue-600 ml-2">(Auto-calculé depuis les sous-critères)</span>' : ''}
                    </label>
                    <select data-critere-id="${critere.id}" data-poids="${critere.poids}" 
                        class="score-input w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        ${critere.sous_criteres.length > 0 ? 'disabled title="Score calculé automatiquement à partir des sous-critères"' : 'required'}>
                        <option value="">Sélectionner un score...</option>
                        <option value="0">0 - Risque Critique 🔴</option>
                        <option value="1">1 - Risque Élevé 🟠</option>
                        <option value="2">2 - Risque Modéré 🟡</option>
                        <option value="3">3 - Risque Faible 🟢</option>
                    </select>
                    ${critere.sous_criteres.length > 0 ? '<p class="text-xs text-gray-500 mt-1"><i class="fas fa-info-circle mr-1"></i>Évaluez les sous-critères ci-dessous, le score sera calculé automatiquement</p>' : ''}
                </div>

                ${hasGuide ? `
                    <!-- Guide de notation -->
                    <div class="mb-3">
                        <button type="button" class="text-sm text-blue-600 hover:text-blue-800 flex items-center" 
                            onclick="toggleGuide('guide-${critere.id}')">
                            <i class="fas fa-book mr-2"></i>Afficher le guide de notation
                        </button>
                        <div id="guide-${critere.id}" class="hidden mt-2 p-3 bg-white border border-blue-200 rounded text-sm">
                            ${['0', '1', '2', '3'].map(score => critere.guide_notation[score] ? `
                                <div class="mb-2">
                                    <strong class="text-gray-800">Score ${score}:</strong>
                                    <span class="text-gray-600">${critere.guide_notation[score]}</span>
                                </div>
                            ` : '').join('')}
                        </div>
                    </div>
                ` : ''}

                <!-- Justification -->
                <div>
                    <label class="block text-gray-700 font-medium mb-2">Justification</label>
                    <textarea data-critere-justif="${critere.id}" rows="2" 
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Expliquez votre évaluation pour ce critère..."></textarea>
                </div>

                ${critere.sous_criteres.length > 0 ? `
                    <!-- Sous-critères -->
                    <div class="mt-4 ml-4 space-y-3 border-l-4 border-blue-300 pl-4 bg-blue-50 rounded-r py-3">
                        <p class="text-sm font-semibold text-gray-800 mb-3">
                            <i class="fas fa-layer-group mr-2 text-blue-600"></i>Sous-critères à évaluer (${critere.sous_criteres.length})
                        </p>
                        ${critere.sous_criteres.map((sc, scIndex) => `
                            <div class="bg-white border-2 border-gray-200 rounded-lg p-4 shadow-sm">
                                <div class="flex justify-between items-start mb-3">
                                    <div class="flex-1">
                                        <p class="text-sm font-semibold text-gray-800">
                                            <span class="inline-block w-6 h-6 bg-blue-500 text-white rounded-full text-xs flex items-center justify-center mr-2">${scIndex + 1}</span>
                                            ${sc.nom}
                                        </p>
                                        ${sc.commentaire ? `<p class="text-xs text-gray-600 mt-1 ml-8">${sc.commentaire}</p>` : ''}
                                    </div>
                                    <span class="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">${sc.poids}%</span>
                                </div>
                                <div class="ml-8">
                                    <label class="block text-xs font-medium text-gray-700 mb-1">Score *</label>
                                    <select data-sous-critere-id="${sc.id}" data-sous-critere-poids="${sc.poids}"
                                        class="sous-critere-input w-full px-3 py-2 text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        required>
                                        <option value="">— Sélectionner un score —</option>
                                        <option value="0">0 - Risque Critique 🔴</option>
                                        <option value="1">1 - Risque Élevé 🟠</option>
                                        <option value="2">2 - Risque Modéré 🟡</option>
                                        <option value="3">3 - Risque Faible 🟢</option>
                                    </select>
                                    <label class="block text-xs font-medium text-gray-700 mt-3 mb-1">Justification *</label>
                                    <textarea data-sous-critere-justif="${sc.id}" rows="2" 
                                        class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        placeholder="Expliquez pourquoi vous attribuez ce score à ce sous-critère..."
                                        required></textarea>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    // Ajouter les event listeners pour recalculer le score
    document.querySelectorAll('.score-input').forEach(input => {
        input.addEventListener('change', calculerScoreGlobal);
    });
    
    // Event listeners pour sous-critères : recalculer le score du critère parent
    document.querySelectorAll('.sous-critere-input').forEach(input => {
        input.addEventListener('change', (e) => {
            recalculerScoreCritereParent(e.target);
            calculerScoreGlobal();
        });
    });
}

/**
 * Recalcule le score d'un critère basé sur ses sous-critères
 */
function recalculerScoreCritereParent(sousCritereInput) {
    // Trouver le conteneur du critère parent
    const critereContainer = sousCritereInput.closest('.border.border-gray-200.rounded-lg');
    if (!critereContainer) return;
    
    const critereParentContainer = critereContainer.closest('.border.border-gray-200.rounded-lg.p-5');
    if (!critereParentContainer) return;
    
    // Récupérer tous les sous-critères de ce critère
    const sousCritereInputs = critereParentContainer.querySelectorAll('.sous-critere-input');
    
    let scoreTotal = 0;
    let poidsTotal = 0;
    let nbScores = 0;
    
    sousCritereInputs.forEach(input => {
        const score = parseFloat(input.value);
        const poids = parseFloat(input.dataset.sousCriterePoids);
        
        if (!isNaN(score)) {
            scoreTotal += score * poids;
            poidsTotal += poids;
            nbScores++;
        }
    });
    
    // Si au moins un sous-critère est noté, calculer et appliquer au critère parent
    if (nbScores > 0 && poidsTotal > 0) {
        const scoreMoyen = scoreTotal / poidsTotal;
        const scoreArrondi = Math.round(scoreMoyen); // Arrondi à l'entier
        
        // Trouver le select du critère parent
        const critereSelect = critereParentContainer.querySelector('.score-input');
        if (critereSelect) {
            critereSelect.value = scoreArrondi.toString();
            
            // Ajouter un indicateur visuel
            if (!critereSelect.dataset.autoCalculated) {
                const label = critereParentContainer.querySelector('label[class*="font-medium mb-2"]');
                if (label && !label.querySelector('.auto-calc-badge')) {
                    const badge = document.createElement('span');
                    badge.className = 'auto-calc-badge ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded';
                    badge.innerHTML = '<i class="fas fa-calculator mr-1"></i>Auto-calculé';
                    label.appendChild(badge);
                }
            }
            critereSelect.dataset.autoCalculated = 'true';
        }
    }
}

/**
 * Calcule le score global pondéré
 */
function calculerScoreGlobal() {
    const inputs = document.querySelectorAll('.score-input');
    let scoreTotal = 0;
    let poidsTotal = 0;
    let nbScores = 0;

    inputs.forEach(input => {
        const score = parseFloat(input.value);
        const poids = parseFloat(input.dataset.poids);
        
        if (!isNaN(score)) {
            scoreTotal += score * poids;
            poidsTotal += poids;
            nbScores++;
        }
    });

    if (nbScores === 0) {
        document.getElementById('score-global').textContent = '-';
        document.getElementById('score-bar').style.width = '0%';
        document.getElementById('score-bar').style.backgroundColor = '#cbd5e1';
        return;
    }

    const scoreMoyen = poidsTotal > 0 ? scoreTotal / poidsTotal : 0;
    const scoreArrondi = Math.round(scoreMoyen * 100) / 100;

    // Afficher le score
    document.getElementById('score-global').textContent = scoreArrondi.toFixed(2);
    
    // Barre de progression
    const pourcentage = (scoreArrondi / 3) * 100;
    document.getElementById('score-bar').style.width = `${pourcentage}%`;
    
    // Couleur selon le score
    let couleur = '#10b981'; // Vert (faible)
    if (scoreArrondi < 1) couleur = '#ef4444'; // Rouge (critique)
    else if (scoreArrondi < 2) couleur = '#f59e0b'; // Orange (élevé)
    else if (scoreArrondi < 2.5) couleur = '#eab308'; // Jaune (modéré)
    
    document.getElementById('score-bar').style.backgroundColor = couleur;
    document.getElementById('score-global').style.color = couleur;
}

/**
 * Toggle affichage guide
 */
function toggleGuide(guideId) {
    const guide = document.getElementById(guideId);
    guide.classList.toggle('hidden');
}

/**
 * Sauvegarde la cotation détaillée
 */
async function sauvegarderCotationDetaillee(form) {
    const formData = new FormData(form);
    const tiersId = formData.get('tiers_id');
    const risque = formData.get('risque');
    const famille = formData.get('famille');
    const details = formData.get('details') || '';

    // Récupérer tous les scores des critères
    const inputs = document.querySelectorAll('.score-input');
    const evaluations = [];
    
    inputs.forEach(input => {
        if (input.value) {
            const critereId = input.dataset.critereId;
            const score = parseInt(input.value);
            const justification = document.querySelector(`[data-critere-justif="${critereId}"]`).value;
            
            // Récupérer les sous-critères de ce critère
            const critereContainer = input.closest('.border.border-gray-200.rounded-lg.p-5');
            const sousCritereInputs = critereContainer ? critereContainer.querySelectorAll('.sous-critere-input') : [];
            const sousCriteresEval = [];
            
            sousCritereInputs.forEach(scInput => {
                if (scInput.value) {
                    const scId = scInput.dataset.sousCritereId;
                    const scScore = parseInt(scInput.value);
                    const scJustif = document.querySelector(`[data-sous-critere-justif="${scId}"]`);
                    const scJustification = scJustif ? scJustif.value : '';
                    
                    sousCriteresEval.push({
                        sous_critere_id: scId,
                        score: scScore,
                        justification: scJustification
                    });
                }
            });
            
            evaluations.push({
                critere_id: critereId,
                score: score,
                justification: justification,
                sous_criteres: sousCriteresEval
            });
        }
    });

    if (evaluations.length === 0) {
        alert('⚠️ Veuillez évaluer au moins un critère.');
        return;
    }

    // Calculer le score global
    const scoreGlobal = parseFloat(document.getElementById('score-global').textContent);

    if (isNaN(scoreGlobal)) {
        alert('⚠️ Erreur de calcul du score global.');
        return;
    }

    // Créer l'objet cotation
    const cotationData = {
        tiers_id: tiersId,
        risque: risque,
        famille: famille,
        score: Math.round(scoreGlobal), // Score arrondi pour la cotation globale
        score_detaille: scoreGlobal.toFixed(2), // Score précis stocké séparément
        raison: `Évaluation détaillée sur ${evaluations.length} critère(s)`,
        details: JSON.stringify({
            commentaire: details,
            evaluations: evaluations,
            score_calcule: scoreGlobal
        }),
        date_cotation: new Date().toISOString(),
        utilisateur: state.currentUser?.nom || 'Utilisateur'
    };

    try {
        const response = await fetch('tables/cotations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cotationData)
        });

        if (response.ok) {
            await loadAllData();
            renderCotations();
            updateDashboard();
            closeModal('cotation-detaillee-modal');
            
            // Notification de succès
            if (typeof showNotification === 'function') {
                showNotification('Évaluation détaillée enregistrée avec succès', 'success');
            } else {
                alert('✅ Évaluation enregistrée avec succès !');
            }
        } else {
            throw new Error('Erreur lors de la sauvegarde');
        }
    } catch (error) {
        console.error('Erreur:', error);
        alert('❌ Erreur lors de l\'enregistrement de l\'évaluation.');
    }
}
