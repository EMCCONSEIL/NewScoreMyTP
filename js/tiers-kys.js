/**
 * ScoreMyTP - Know Your Supplier (KYS) Module
 * Interface enrichie pour mieux identifier et connaître les tiers
 * Basé sur les meilleures pratiques de Due Diligence
 */

console.log('📋 Module KYS (Know Your Supplier) chargé');

/**
 * Ouvre le modal enrichi KYS pour créer ou éditer un tiers
 * @param {string|null} tiersId - ID du tiers à éditer (null pour création)
 */
async function openTiersKYSModal(tiersId = null) {
    let tierData = null;
    let isEdit = false;

    if (tiersId) {
        isEdit = true;
        const response = await fetch(`tables/tiers/${tiersId}`);
        tierData = await response.json();
    }

    const modalHTML = `
        <div id="tiers-kys-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
            <div class="bg-white rounded-xl max-w-7xl w-full my-8 fade-in shadow-2xl">
                <!-- Header -->
                <div class="gradient-primary text-white px-8 py-6 rounded-t-xl">
                    <h3 class="text-2xl font-bold flex items-center">
                        <i class="fas fa-building mr-3"></i>
                        ${isEdit ? 'Modifier le Tiers - Know Your Supplier' : 'Nouveau Tiers - Know Your Supplier'}
                    </h3>
                    <p class="text-blue-100 mt-2">Due Diligence complète pour une identification exhaustive du tiers</p>
                </div>

                <!-- Form avec tabs -->
                <form id="tiers-kys-form" class="p-8">
                    <!-- Navigation par onglets -->
                    <div class="border-b border-gray-200 mb-6">
                        <nav class="flex space-x-4" role="tablist">
                            <button type="button" class="kys-tab active px-4 py-3 font-medium border-b-2 border-blue-500 text-blue-600 hover:text-blue-700" data-tab="identite">
                                <i class="fas fa-id-card mr-2"></i>Identité
                            </button>
                            <button type="button" class="kys-tab px-4 py-3 font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700" data-tab="structure">
                                <i class="fas fa-sitemap mr-2"></i>Structure Juridique
                            </button>
                            <button type="button" class="kys-tab px-4 py-3 font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700" data-tab="financier">
                                <i class="fas fa-chart-line mr-2"></i>Financier
                            </button>
                            <button type="button" class="kys-tab px-4 py-3 font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700" data-tab="conformite">
                                <i class="fas fa-shield-alt mr-2"></i>Conformité
                            </button>
                            <button type="button" class="kys-tab px-4 py-3 font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700" data-tab="contact">
                                <i class="fas fa-address-book mr-2"></i>Contact & Activité
                            </button>
                        </nav>
                    </div>

                    <!-- Tab Content: Identité -->
                    <div id="tab-identite" class="kys-tab-content">
                        <h4 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-fingerprint mr-2 text-blue-600"></i>
                            Identification du Tiers
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">SIRET / ID Fiscal *</label>
                                <input type="text" name="siret" value="${tierData?.siret || ''}" required 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <p class="text-xs text-gray-500 mt-1">Identifiant unique légal</p>
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-gray-700 font-medium mb-2">Nom / Raison Sociale *</label>
                                <input type="text" name="nom" value="${tierData?.nom || ''}" required 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Nom Commercial</label>
                                <input type="text" name="nom_commercial" value="${tierData?.nom_commercial || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Code NACE / APE</label>
                                <input type="text" name="code_nace" value="${tierData?.code_nace || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <p class="text-xs text-gray-500 mt-1">Classification activité</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">N° TVA Intracommunautaire</label>
                                <input type="text" name="numero_tva" value="${tierData?.numero_tva || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Famille Principale *</label>
                                <select name="famille_principale" required 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Sélectionner...</option>
                                    ${APP_CONFIG.FAMILLES_TIERS.map(f => 
                                        `<option ${tierData?.famille_principale === f ? 'selected' : ''}>${f}</option>`
                                    ).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Statut *</label>
                                <select name="statut" required 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Sélectionner...</option>
                                    ${APP_CONFIG.STATUTS_TIERS.map(s => 
                                        `<option ${tierData?.statut === s ? 'selected' : ''}>${s}</option>`
                                    ).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Date de Création</label>
                                <input type="date" name="date_creation_entite" value="${tierData?.date_creation_entite || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                        </div>
                    </div>

                    <!-- Tab Content: Structure Juridique -->
                    <div id="tab-structure" class="kys-tab-content hidden">
                        <h4 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-landmark mr-2 text-blue-600"></i>
                            Structure Juridique et Gouvernance
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Personne Juridique</label>
                                <select name="personne_juridique" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Sélectionner...</option>
                                    <option ${tierData?.personne_juridique === 'Morale' ? 'selected' : ''}>Morale</option>
                                    <option ${tierData?.personne_juridique === 'Physique' ? 'selected' : ''}>Physique</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Forme Juridique</label>
                                <select name="forme_juridique" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Sélectionner...</option>
                                    <option ${tierData?.forme_juridique === 'SAS' ? 'selected' : ''}>SAS</option>
                                    <option ${tierData?.forme_juridique === 'SARL' ? 'selected' : ''}>SARL</option>
                                    <option ${tierData?.forme_juridique === 'SA' ? 'selected' : ''}>SA</option>
                                    <option ${tierData?.forme_juridique === 'SCI' ? 'selected' : ''}>SCI</option>
                                    <option ${tierData?.forme_juridique === 'Auto-entrepreneur' ? 'selected' : ''}>Auto-entrepreneur</option>
                                    <option ${tierData?.forme_juridique === 'Association' ? 'selected' : ''}>Association</option>
                                    <option ${tierData?.forme_juridique === 'Autre' ? 'selected' : ''}>Autre</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Capital Social</label>
                                <input type="number" name="capital_social" value="${tierData?.capital_social || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <p class="text-xs text-gray-500 mt-1">En devise locale</p>
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-gray-700 font-medium mb-2">Société Mère / Groupe</label>
                                <input type="text" name="societe_mere" value="${tierData?.societe_mere || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <p class="text-xs text-gray-500 mt-1">Si le tiers fait partie d'un groupe</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Cotation Bourse</label>
                                <select name="cotation_bourse" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Non renseigné</option>
                                    <option ${tierData?.cotation_bourse === 'Oui' ? 'selected' : ''}>Oui</option>
                                    <option ${tierData?.cotation_bourse === 'Non' ? 'selected' : ''}>Non</option>
                                </select>
                            </div>
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Bénéficiaires Effectifs Ultimes (UBO)</label>
                                <textarea name="beneficiaires_effectifs" rows="3" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Noms, % détention, lien politique...">${tierData?.beneficiaires_effectifs || ''}</textarea>
                                <p class="text-xs text-gray-500 mt-1">Personnes détenant >25% du capital ou exerçant un contrôle effectif</p>
                            </div>
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Dirigeants Clés</label>
                                <textarea name="dirigeants_cles" rows="3" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Nom, fonction, date de nomination...">${tierData?.dirigeants_cles || ''}</textarea>
                            </div>
                        </div>
                    </div>

                    <!-- Tab Content: Financier -->
                    <div id="tab-financier" class="kys-tab-content hidden">
                        <h4 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-money-bill-wave mr-2 text-blue-600"></i>
                            Santé Financière et Activité
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Chiffre d'Affaires Annuel</label>
                                <input type="number" name="chiffre_affaires" value="${tierData?.chiffre_affaires || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <p class="text-xs text-gray-500 mt-1">Dernier exercice clos</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Effectif</label>
                                <input type="number" name="effectif" value="${tierData?.effectif || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Notation Financière</label>
                                <select name="notation_financiere" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Non renseigné</option>
                                    <option ${tierData?.notation_financiere === 'AAA' ? 'selected' : ''}>AAA - Excellence</option>
                                    <option ${tierData?.notation_financiere === 'AA' ? 'selected' : ''}>AA - Très forte</option>
                                    <option ${tierData?.notation_financiere === 'A' ? 'selected' : ''}>A - Forte</option>
                                    <option ${tierData?.notation_financiere === 'BBB' ? 'selected' : ''}>BBB - Bonne</option>
                                    <option ${tierData?.notation_financiere === 'BB' ? 'selected' : ''}>BB - Moyenne</option>
                                    <option ${tierData?.notation_financiere === 'B' ? 'selected' : ''}>B - Faible</option>
                                    <option ${tierData?.notation_financiere === 'CCC' ? 'selected' : ''}>CCC - Très faible</option>
                                    <option ${tierData?.notation_financiere === 'D' ? 'selected' : ''}>D - Défaut</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Score Altman Z (Risque Faillite)</label>
                                <input type="number" step="0.01" name="score_altman" value="${tierData?.score_altman || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <p class="text-xs text-gray-500 mt-1">&gt;2.99: Sûr, 1.8-2.99: Zone grise, &lt;1.8: Risque</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Montant Assurance RC Pro</label>
                                <input type="number" name="assurance_rc_montant" value="${tierData?.assurance_rc_montant || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Date Expiration Assurance</label>
                                <input type="date" name="assurance_expiration" value="${tierData?.assurance_expiration || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Principaux Clients / Marchés</label>
                                <textarea name="principaux_clients" rows="2" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">${tierData?.principaux_clients || ''}</textarea>
                            </div>
                        </div>
                    </div>

                    <!-- Tab Content: Conformité -->
                    <div id="tab-conformite" class="kys-tab-content hidden">
                        <h4 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-clipboard-check mr-2 text-blue-600"></i>
                            Conformité, Certifications et Risques
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Certifications et Labels</label>
                                <input type="text" name="certifications" value="${tierData?.certifications || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="ISO 9001, ISO 27001, SOC2, ISO 14001, OHSAS 18001...">
                                <p class="text-xs text-gray-500 mt-1">Séparer par des virgules</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Screening Sanctions</label>
                                <select name="screening_sanctions" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Non effectué</option>
                                    <option ${tierData?.screening_sanctions === 'Aucune alerte' ? 'selected' : ''}>Aucune alerte</option>
                                    <option ${tierData?.screening_sanctions === 'Alerte faible' ? 'selected' : ''}>Alerte faible</option>
                                    <option ${tierData?.screening_sanctions === 'Alerte moyenne' ? 'selected' : ''}>Alerte moyenne</option>
                                    <option ${tierData?.screening_sanctions === 'Alerte élevée' ? 'selected' : ''}>Alerte élevée</option>
                                </select>
                                <p class="text-xs text-gray-500 mt-1">OFAC, ONU, UE, etc.</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Date Dernier Screening</label>
                                <input type="date" name="date_screening" value="${tierData?.date_screening || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">PPE (Personne Politiquement Exposée)</label>
                                <select name="pep_status" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Non vérifié</option>
                                    <option ${tierData?.pep_status === 'Non' ? 'selected' : ''}>Non</option>
                                    <option ${tierData?.pep_status === 'Oui - Direct' ? 'selected' : ''}>Oui - Direct</option>
                                    <option ${tierData?.pep_status === 'Oui - Indirect' ? 'selected' : ''}>Oui - Indirect (famille/proche)</option>
                                </select>
                            </div>
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Antécédents Judiciaires / Litiges</label>
                                <textarea name="antecedents_judiciaires" rows="3" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Condamnations, procédures en cours, amendes...">${tierData?.antecedents_judiciaires || ''}</textarea>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Notation ESG</label>
                                <select name="notation_esg" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Non renseigné</option>
                                    <option ${tierData?.notation_esg === 'A+' ? 'selected' : ''}>A+ - Excellent</option>
                                    <option ${tierData?.notation_esg === 'A' ? 'selected' : ''}>A - Très bon</option>
                                    <option ${tierData?.notation_esg === 'B' ? 'selected' : ''}>B - Bon</option>
                                    <option ${tierData?.notation_esg === 'C' ? 'selected' : ''}>C - Moyen</option>
                                    <option ${tierData?.notation_esg === 'D' ? 'selected' : ''}>D - Faible</option>
                                    <option ${tierData?.notation_esg === 'E' ? 'selected' : ''}>E - Très faible</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Index Corruption (CPI)</label>
                                <input type="number" name="indice_corruption" value="${tierData?.indice_corruption || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <p class="text-xs text-gray-500 mt-1">Score Transparency International (0-100)</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Conformité RGPD</label>
                                <select name="conformite_rgpd" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Non évalué</option>
                                    <option ${tierData?.conformite_rgpd === 'Conforme' ? 'selected' : ''}>Conforme</option>
                                    <option ${tierData?.conformite_rgpd === 'Partiellement conforme' ? 'selected' : ''}>Partiellement conforme</option>
                                    <option ${tierData?.conformite_rgpd === 'Non conforme' ? 'selected' : ''}>Non conforme</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- Tab Content: Contact & Activité -->
                    <div id="tab-contact" class="kys-tab-content hidden">
                        <h4 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-map-marker-alt mr-2 text-blue-600"></i>
                            Coordonnées et Activité Géographique
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Adresse Siège Social</label>
                                <input type="text" name="adresse" value="${tierData?.adresse || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Ville</label>
                                <input type="text" name="ville" value="${tierData?.ville || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Code Postal</label>
                                <input type="text" name="code_postal" value="${tierData?.code_postal || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Pays</label>
                                <input type="text" name="pays" value="${tierData?.pays || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Risque Géographique Pays</label>
                                <select name="risque_geo" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                    <option value="">Non évalué</option>
                                    <option ${tierData?.risque_geo === 'Faible' ? 'selected' : ''}>Faible</option>
                                    <option ${tierData?.risque_geo === 'Moyen' ? 'selected' : ''}>Moyen</option>
                                    <option ${tierData?.risque_geo === 'Élevé' ? 'selected' : ''}>Élevé</option>
                                    <option ${tierData?.risque_geo === 'Critique' ? 'selected' : ''}>Critique</option>
                                </select>
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-gray-700 font-medium mb-2">Pays d'Activité / Implantations</label>
                                <input type="text" name="pays_activite" value="${tierData?.pays_activite || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="France, Allemagne, États-Unis...">
                                <p class="text-xs text-gray-500 mt-1">Séparer par des virgules</p>
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Email</label>
                                <input type="email" name="email" value="${tierData?.email || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Téléphone</label>
                                <input type="tel" name="telephone" value="${tierData?.telephone || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Site Web</label>
                                <input type="url" name="site_web" value="${tierData?.site_web || ''}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            </div>
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Description Activité</label>
                                <textarea name="description_activite" rows="3" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Nature précise de l'activité, produits/services offerts...">${tierData?.description_activite || ''}</textarea>
                            </div>
                            <div class="md:col-span-3">
                                <label class="block text-gray-700 font-medium mb-2">Notes / Remarques</label>
                                <textarea name="notes" rows="3" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Informations complémentaires, historique de relation...">${tierData?.notes || ''}</textarea>
                            </div>
                        </div>
                    </div>

                    <!-- Footer Actions -->
                    <div class="flex justify-between items-center pt-6 border-t border-gray-200 mt-6">
                        <button type="button" onclick="closeModal('tiers-kys-modal')" 
                            class="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition">
                            <i class="fas fa-times mr-2"></i>Annuler
                        </button>
                        <button type="submit" class="gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-lg">
                            <i class="fas fa-save mr-2"></i>${isEdit ? 'Enregistrer les modifications' : 'Créer le tiers'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modals-container').innerHTML = modalHTML;

    // Gestion des onglets
    setupTabNavigation();

    // Gestion de la soumission du formulaire
    document.getElementById('tiers-kys-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Ajouter les métadonnées
        if (!isEdit) {
            data.date_creation = new Date().toISOString();
        }
        data.date_modification = new Date().toISOString();

        try {
            const method = isEdit ? 'PUT' : 'POST';
            const url = isEdit ? `tables/tiers/${tiersId}` : 'tables/tiers';
            
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                await loadAllData();
                renderTiers();
                updateDashboard();
                closeModal('tiers-kys-modal');
                
                // Afficher un message de succès
                showNotification(
                    isEdit ? 'Tiers modifié avec succès' : 'Tiers créé avec succès',
                    'success'
                );
            }
        } catch (error) {
            console.error('Erreur:', error);
            showNotification('Erreur lors de l\'enregistrement du tiers', 'error');
        }
    });
}

/**
 * Configure la navigation par onglets du modal KYS
 */
function setupTabNavigation() {
    const tabs = document.querySelectorAll('.kys-tab');
    const tabContents = document.querySelectorAll('.kys-tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;

            // Désactiver tous les onglets et contenus
            tabs.forEach(t => {
                t.classList.remove('active', 'border-blue-500', 'text-blue-600');
                t.classList.add('border-transparent', 'text-gray-500');
            });
            tabContents.forEach(content => content.classList.add('hidden'));

            // Activer l'onglet cliqué
            tab.classList.add('active', 'border-blue-500', 'text-blue-600');
            tab.classList.remove('border-transparent', 'text-gray-500');

            // Afficher le contenu correspondant
            document.getElementById(`tab-${targetTab}`).classList.remove('hidden');
        });
    });
}

/**
 * Affiche une notification toast
 * @param {string} message - Le message à afficher
 * @param {string} type - Type: 'success', 'error', 'warning', 'info'
 */
function showNotification(message, type = 'info') {
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        warning: 'bg-orange-500',
        info: 'bg-blue-500'
    };

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-3 fade-in`;
    notification.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Ouvre un modal détaillé en lecture seule pour consulter un tiers
 * @param {string} tiersId - ID du tiers à afficher
 */
async function viewTiersKYSDetail(tiersId) {
    const response = await fetch(`tables/tiers/${tiersId}`);
    const tier = await response.json();

    // Calculer des indicateurs
    const cotations = state.cotations
        .filter(c => c.tiers_id === tiersId)
        .sort((a, b) => new Date(b.date_cotation) - new Date(a.date_cotation));
    
    const lastCotation = cotations[0];
    const avgScore = lastCotation ? 
        ((lastCotation.score_anticorruption || 0) + 
         (lastCotation.score_cyber || 0) + 
         (lastCotation.score_fournisseur || 0)) / 3 : null;

    const modalHTML = `
        <div id="tiers-detail-modal" class="modal active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
            <div class="bg-white rounded-xl max-w-6xl w-full my-8 fade-in shadow-2xl">
                <!-- Header -->
                <div class="gradient-primary text-white px-8 py-6 rounded-t-xl">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-2xl font-bold flex items-center">
                                <i class="fas fa-building mr-3"></i>
                                ${tier.nom}
                            </h3>
                            <p class="text-blue-100 mt-2">${tier.famille_principale} • ${tier.statut}</p>
                        </div>
                        <div class="text-right">
                            ${avgScore !== null ? `
                                <div class="text-sm text-blue-100">Score Global</div>
                                <div class="text-3xl font-bold">${avgScore.toFixed(1)}/3</div>
                            ` : '<div class="text-sm text-blue-100">Non évalué</div>'}
                        </div>
                    </div>
                </div>

                <!-- Content -->
                <div class="p-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${renderKYSDetailSection('Identification', 'fa-fingerprint', [
                            { label: 'SIRET', value: tier.siret },
                            { label: 'Nom Commercial', value: tier.nom_commercial },
                            { label: 'Code NACE', value: tier.code_nace },
                            { label: 'N° TVA', value: tier.numero_tva }
                        ])}
                        
                        ${renderKYSDetailSection('Structure Juridique', 'fa-landmark', [
                            { label: 'Personne', value: tier.personne_juridique },
                            { label: 'Forme', value: tier.forme_juridique },
                            { label: 'Capital Social', value: tier.capital_social ? `${tier.capital_social} €` : null },
                            { label: 'Société Mère', value: tier.societe_mere },
                            { label: 'Cotation Bourse', value: tier.cotation_bourse }
                        ])}
                        
                        ${renderKYSDetailSection('Financier', 'fa-chart-line', [
                            { label: 'CA Annuel', value: tier.chiffre_affaires ? `${tier.chiffre_affaires} €` : null },
                            { label: 'Effectif', value: tier.effectif },
                            { label: 'Notation', value: tier.notation_financiere },
                            { label: 'Score Altman Z', value: tier.score_altman }
                        ])}
                        
                        ${renderKYSDetailSection('Conformité', 'fa-shield-alt', [
                            { label: 'Certifications', value: tier.certifications },
                            { label: 'Screening Sanctions', value: tier.screening_sanctions },
                            { label: 'Statut PPE', value: tier.pep_status },
                            { label: 'Notation ESG', value: tier.notation_esg },
                            { label: 'Conformité RGPD', value: tier.conformite_rgpd }
                        ])}
                        
                        ${renderKYSDetailSection('Géographie', 'fa-map-marker-alt', [
                            { label: 'Ville', value: tier.ville },
                            { label: 'Pays', value: tier.pays },
                            { label: 'Risque Géographique', value: tier.risque_geo },
                            { label: 'Pays d\'Activité', value: tier.pays_activite }
                        ])}
                        
                        ${renderKYSDetailSection('Contact', 'fa-address-book', [
                            { label: 'Email', value: tier.email },
                            { label: 'Téléphone', value: tier.telephone },
                            { label: 'Site Web', value: tier.site_web ? `<a href="${tier.site_web}" target="_blank" class="text-blue-600 hover:underline">${tier.site_web}</a>` : null }
                        ])}
                    </div>

                    ${tier.beneficiaires_effectifs ? `
                        <div class="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <h5 class="font-bold text-gray-800 mb-2"><i class="fas fa-users mr-2"></i>Bénéficiaires Effectifs (UBO)</h5>
                            <p class="text-gray-700 whitespace-pre-line">${tier.beneficiaires_effectifs}</p>
                        </div>
                    ` : ''}

                    ${tier.antecedents_judiciaires ? `
                        <div class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <h5 class="font-bold text-gray-800 mb-2"><i class="fas fa-gavel mr-2"></i>Antécédents Judiciaires</h5>
                            <p class="text-gray-700 whitespace-pre-line">${tier.antecedents_judiciaires}</p>
                        </div>
                    ` : ''}

                    ${tier.notes ? `
                        <div class="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h5 class="font-bold text-gray-800 mb-2"><i class="fas fa-sticky-note mr-2"></i>Notes</h5>
                            <p class="text-gray-700 whitespace-pre-line">${tier.notes}</p>
                        </div>
                    ` : ''}
                </div>

                <!-- Footer -->
                <div class="flex justify-between items-center px-8 py-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                    <button type="button" onclick="closeModal('tiers-detail-modal')" 
                        class="px-6 py-2 border-2 border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-white transition">
                        <i class="fas fa-times mr-2"></i>Fermer
                    </button>
                    <button type="button" onclick="closeModal('tiers-detail-modal'); openTiersKYSModal('${tiersId}');" 
                        class="gradient-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition">
                        <i class="fas fa-edit mr-2"></i>Modifier
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modals-container').innerHTML = modalHTML;
}

/**
 * Génère le HTML pour une section de détail KYS
 */
function renderKYSDetailSection(title, icon, fields) {
    const validFields = fields.filter(f => f.value);
    if (validFields.length === 0) return '';

    return `
        <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-bold text-gray-800 mb-3 flex items-center">
                <i class="fas ${icon} mr-2 text-blue-600"></i>
                ${title}
            </h5>
            <div class="space-y-2">
                ${validFields.map(f => `
                    <div>
                        <div class="text-xs text-gray-500">${f.label}</div>
                        <div class="text-sm text-gray-800 font-medium">${f.value}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}
