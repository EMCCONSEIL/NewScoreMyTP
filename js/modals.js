// Modal Functions

// Open Tiers Modal
function openTiersModal() {
    const modalHTML = `
        <div id="tiers-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
            <div class="bg-white rounded-xl p-8 max-w-4xl w-full mx-4 my-8 fade-in">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">Nouveau Tiers</h3>
                <form id="tiers-form" class="space-y-4">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">SIRET *</label>
                            <input type="text" name="siret" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Nom *</label>
                            <input type="text" name="nom" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Famille principale *</label>
                            <select name="famille_principale" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                ${APP_CONFIG.FAMILLES_TIERS.map(f => `<option>${f}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Statut *</label>
                            <select name="statut" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                ${APP_CONFIG.STATUTS_TIERS.map(s => `<option>${s}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Personne juridique</label>
                            <select name="personne_juridique" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                <option>Morale</option>
                                <option>Physique</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Forme juridique</label>
                            <select name="forme_juridique" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                <option>SAS</option>
                                <option>SARL</option>
                                <option>SA</option>
                                <option>SCI</option>
                                <option>Auto-entrepreneur</option>
                                <option>Association</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Email</label>
                            <input type="email" name="email" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Téléphone</label>
                            <input type="tel" name="telephone" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Ville</label>
                            <input type="text" name="ville" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Pays</label>
                            <input type="text" name="pays" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                    </div>
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" onclick="closeModal('tiers-modal')" class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
                            Annuler
                        </button>
                        <button type="submit" class="gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
                            Créer le tiers
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
    
    document.getElementById('tiers-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        data.date_creation = new Date().toISOString();
        
        try {
            const response = await fetch('tables/tiers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                await loadAllData();
                renderTiers();
                updateDashboard();
                closeModal('tiers-modal');
            }
        } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur lors de la création du tiers');
        }
    });
}

// Open Event Modal
function openEventModal() {
    const tiersOptions = state.tiers.map(t => `<option value="${t.id}">${t.nom}</option>`).join('');
    
    const modalHTML = `
        <div id="event-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 fade-in">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">Nouvel Événement</h3>
                <form id="event-form" class="space-y-4">
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Tiers *</label>
                        <select name="tiers_id" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="">Sélectionner un tiers...</option>
                            ${tiersOptions}
                        </select>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Type d'événement *</label>
                        <select name="type" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="">Sélectionner...</option>
                            ${APP_CONFIG.TYPES_EVENEMENTS.map(t => `<option>${t}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Date *</label>
                        <input type="date" name="date_evenement" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Description</label>
                        <textarea name="description" rows="4" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                    </div>
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" onclick="closeModal('event-modal')" class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
                            Annuler
                        </button>
                        <button type="submit" class="gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
                            Créer l'événement
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
    
    document.getElementById('event-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        data.date_evenement = new Date(data.date_evenement).toISOString();
        
        try {
            const response = await fetch('tables/evenements', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                await loadAllData();
                renderEvenements();
                updateDashboard();
                closeModal('event-modal');
            }
        } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur lors de la création de l\'événement');
        }
    });
}

// Open Cotation Modal
function openCotationModal() {
    const tiersOptions = state.tiers.map(t => `<option value="${t.id}">${t.nom}</option>`).join('');
    
    const modalHTML = `
        <div id="cotation-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 fade-in">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">Nouvelle Cotation</h3>
                <form id="cotation-form" class="space-y-4">
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Tiers *</label>
                        <select name="tiers_id" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="">Sélectionner un tiers...</option>
                            ${tiersOptions}
                        </select>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Type de risque *</label>
                            <select name="risque" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                ${APP_CONFIG.TYPES_RISQUES.map(r => `<option>${r}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Famille *</label>
                            <select name="famille" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                ${APP_CONFIG.FAMILLES_TIERS.map(f => `<option>${f}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Score *</label>
                        <select name="score" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="">Sélectionner...</option>
                            <option value="0">0 - Risque élevé (Rouge)</option>
                            <option value="1">1 - Risque moyen (Orange)</option>
                            <option value="2">2 - Risque faible (Jaune)</option>
                            <option value="3">3 - Risque minimal (Vert)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Raison *</label>
                        <input type="text" name="raison" required placeholder="Ex: Test, Changement de chiffre d'affaires..." class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Détails</label>
                        <textarea name="details" rows="3" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                    </div>
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" onclick="closeModal('cotation-modal')" class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
                            Annuler
                        </button>
                        <button type="submit" class="gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
                            Créer la cotation
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
    
    document.getElementById('cotation-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        data.date_cotation = new Date().toISOString();
        data.utilisateur = state.currentUser.nom;
        data.score = parseInt(data.score);
        
        try {
            const response = await fetch('tables/cotations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                await loadAllData();
                renderCotations();
                updateDashboard();
                closeModal('cotation-modal');
            }
        } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur lors de la création de la cotation');
        }
    });
}

// Open User Modal
function openUserModal() {
    const modalHTML = `
        <div id="user-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 fade-in">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">Nouvel Utilisateur</h3>
                <form id="user-form" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Civilité *</label>
                            <select name="civilite" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                <option>Monsieur</option>
                                <option>Madame</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Prénom *</label>
                            <input type="text" name="prenom" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Nom *</label>
                        <input type="text" name="nom" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Email *</label>
                        <input type="email" name="email" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div class="space-y-2">
                        <label class="flex items-center space-x-2">
                            <input type="checkbox" name="est_admin" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <span class="text-gray-700">Administrateur</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="checkbox" name="peut_parametrer" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <span class="text-gray-700">Peut effectuer les paramétrages</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="checkbox" name="peut_coter" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <span class="text-gray-700">Peut effectuer des cotations</span>
                        </label>
                    </div>
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" onclick="closeModal('user-modal')" class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
                            Annuler
                        </button>
                        <button type="submit" class="gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
                            Créer l'utilisateur
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
    
    document.getElementById('user-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = {
            civilite: formData.get('civilite'),
            prenom: formData.get('prenom'),
            nom: formData.get('nom'),
            email: formData.get('email'),
            est_admin: formData.get('est_admin') === 'on',
            peut_parametrer: formData.get('peut_parametrer') === 'on',
            peut_coter: formData.get('peut_coter') === 'on'
        };
        
        try {
            const response = await fetch('tables/utilisateurs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                await loadAllData();
                renderUtilisateurs();
                closeModal('user-modal');
            }
        } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur lors de la création de l\'utilisateur');
        }
    });
}

// Open Critère Modal
function openCritereModal() {
    const modalHTML = `
        <div id="critere-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 fade-in">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">Nouveau Critère</h3>
                <form id="critere-form" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Type de risque *</label>
                            <select name="risque" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                ${APP_CONFIG.TYPES_RISQUES.map(r => `<option>${r}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Famille *</label>
                            <select name="famille" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Sélectionner...</option>
                                ${APP_CONFIG.FAMILLES_TIERS.map(f => `<option>${f}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Nom du critère *</label>
                        <input type="text" name="nom" required placeholder="Ex: Test A" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Poids *</label>
                        <input type="number" name="poids" required min="1" max="100" placeholder="50" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Commentaire</label>
                        <textarea name="commentaire" rows="2" placeholder="Really important" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                    </div>
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" onclick="closeModal('critere-modal')" class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
                            Annuler
                        </button>
                        <button type="submit" class="gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
                            Créer le critère
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
    
    document.getElementById('critere-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        data.poids = parseInt(data.poids);
        
        try {
            const response = await fetch('tables/criteres', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                await loadAllData();
                renderCriteres();
                closeModal('critere-modal');
            }
        } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur lors de la création du critère');
        }
    });
}

// Open Tier Detail Modal (view only)
function openTierDetailModal() {
    if (!state.currentTier) return;
    
    const tier = state.currentTier;
    const cotations = state.cotations.filter(c => c.tiers_id === tier.id);
    const parties = state.parties_prenantes.filter(p => p.tiers_id === tier.id);
    
    const modalHTML = `
        <div id="tier-detail-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
            <div class="bg-white rounded-xl p-8 max-w-5xl w-full mx-4 my-8 fade-in">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <h3 class="text-2xl font-bold text-gray-800">${tier.nom}</h3>
                        <p class="text-gray-500">SIRET: ${tier.siret || '-'}</p>
                    </div>
                    <button onclick="closeModal('tier-detail-modal')" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
                
                <!-- Tabs -->
                <div class="border-b border-gray-200 mb-6">
                    <div class="flex space-x-8">
                        <button class="tab-button active pb-3 font-medium" onclick="switchTab(event, 'signale')">Signalétique</button>
                        <button class="tab-button pb-3 font-medium" onclick="switchTab(event, 'parties')">Parties prenantes</button>
                        <button class="tab-button pb-3 font-medium" onclick="switchTab(event, 'cotations-tab')">Cotations (${cotations.length})</button>
                    </div>
                </div>
                
                <!-- Tab Content -->
                <div id="signale-tab" class="tab-content">
                    <div class="grid grid-cols-2 gap-4 text-sm">
                        <div><span class="font-medium text-gray-600">Statut:</span> ${tier.statut || '-'}</div>
                        <div><span class="font-medium text-gray-600">Famille:</span> ${tier.famille_principale || '-'}</div>
                        <div><span class="font-medium text-gray-600">Forme juridique:</span> ${tier.forme_juridique || '-'}</div>
                        <div><span class="font-medium text-gray-600">Structure:</span> ${tier.structure_entreprise || '-'}</div>
                        <div><span class="font-medium text-gray-600">Téléphone:</span> ${tier.telephone || '-'}</div>
                        <div><span class="font-medium text-gray-600">Ville:</span> ${tier.ville || '-'}</div>
                        <div><span class="font-medium text-gray-600">Pays:</span> ${tier.pays || '-'}</div>
                    </div>
                </div>
                
                <div id="parties-tab" class="tab-content hidden">
                    ${parties.length > 0 ? `
                        <div class="space-y-3">
                            ${parties.map(p => `
                                <div class="bg-gray-50 p-4 rounded-lg">
                                    <div class="font-medium text-gray-800">${p.prenom} ${p.nom}</div>
                                    <div class="text-sm text-gray-600">Rôle: ${p.role || '-'}</div>
                                    ${p.commentaire ? `<div class="text-sm text-gray-500 mt-1">${p.commentaire}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : '<p class="text-gray-500 text-center py-8">Aucune partie prenante enregistrée</p>'}
                </div>
                
                <div id="cotations-tab-tab" class="tab-content hidden">
                    ${cotations.length > 0 ? `
                        <div class="space-y-3">
                            ${cotations.map(c => {
                                const date = new Date(c.date_cotation).toLocaleDateString('fr-FR');
                                return `
                                    <div class="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
                                        <div class="flex-1">
                                            <div class="font-medium text-gray-800">${c.risque} - ${c.famille}</div>
                                            <div class="text-sm text-gray-600">${c.raison}</div>
                                            <div class="text-xs text-gray-500 mt-1">${date} par ${c.utilisateur}</div>
                                        </div>
                                        <span class="score-badge score-${c.score}">${c.score}</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : '<p class="text-gray-500 text-center py-8">Aucune cotation pour ce tiers</p>'}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
}

// Switch tabs in detail modal
function switchTab(event, tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.remove('hidden');
}

// Close Modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.remove();
    }
}
