// Script d'initialisation des données de démonstration
// À exécuter une seule fois pour peupler la base avec des tiers fictifs enrichis KYS

async function initDemoData() {
    console.log('=== Initialisation des données de démonstration enrichies ===');
    
    try {
        // Vérifier s'il y a déjà des données
        const tiersRes = await fetch('tables/tiers');
        const tiersData = await tiersRes.json();
        const existingTiers = tiersData.data || [];
        
        if (existingTiers.length > 0) {
            const confirm = window.confirm(
                `${existingTiers.length} tiers existent déjà.\n\n` +
                `Voulez-vous :\n` +
                `- OK : Ajouter des tiers supplémentaires\n` +
                `- Annuler : Ne rien faire`
            );
            if (!confirm) {
                console.log('Initialisation annulée par l\'utilisateur');
                return;
            }
        }

        console.log('📋 Création de tiers fictifs avec données KYS complètes...');

        // Données fictives de tiers enrichis
        const tiersFictifs = [
            {
                // Mandataire immobilier
                siret: '12345678900001',
                nom: 'Cabinet Durand & Associés',
                nom_commercial: 'Durand Immobilier',
                code_nace: '6831Z',
                numero_tva: 'FR12345678900',
                famille_principale: 'Mandataires',
                statut: 'Actif',
                date_creation_entite: '2010-03-15',
                
                // Structure juridique
                personne_juridique: 'Morale',
                forme_juridique: 'SAS',
                capital_social: 50000,
                societe_mere: 'Groupe Durand Holding',
                cotation_bourse: 'Non',
                beneficiaires_effectifs: 'Jean Durand (60%), Marie Durand (40%)',
                dirigeants_cles: 'Jean Durand - Président - Depuis 2010\nMarie Durand - Directrice Générale - Depuis 2012',
                
                // Financier
                chiffre_affaires: 2500000,
                effectif: 15,
                notation_financiere: 'A',
                score_altman: 3.2,
                assurance_rc_montant: 2000000,
                assurance_expiration: '2025-12-31',
                principaux_clients: 'Particuliers, PME, investisseurs institutionnels',
                
                // Conformité
                certifications: 'ISO 9001, Qualité Services',
                screening_sanctions: 'Aucune alerte',
                date_screening: '2024-10-15',
                pep_status: 'Non',
                antecedents_judiciaires: '',
                notation_esg: 'B',
                indice_corruption: 73,
                conformite_rgpd: 'Conforme',
                
                // Contact & Activité
                adresse: '45 Avenue de la République',
                ville: 'Lyon',
                code_postal: '69003',
                pays: 'France',
                risque_geo: 'Faible',
                pays_activite: 'France',
                email: 'contact@durand-immo.fr',
                telephone: '+33 4 78 12 34 56',
                site_web: 'https://durand-immo.fr',
                description_activite: 'Transaction immobilière, gestion locative, conseil en investissement',
                notes: 'Partenaire de longue date, excellent relationnel client'
            },
            {
                // Fournisseur IT
                siret: '98765432100002',
                nom: 'TechSolutions SARL',
                nom_commercial: 'TechSol',
                code_nace: '6202A',
                numero_tva: 'FR98765432100',
                famille_principale: 'Fournisseurs',
                statut: 'Actif',
                date_creation_entite: '2015-09-20',
                
                // Structure juridique
                personne_juridique: 'Morale',
                forme_juridique: 'SARL',
                capital_social: 100000,
                societe_mere: '',
                cotation_bourse: 'Non',
                beneficiaires_effectifs: 'Paul Martin (51%), Sophie Bernard (49%)',
                dirigeants_cles: 'Paul Martin - Gérant - Depuis 2015',
                
                // Financier
                chiffre_affaires: 1800000,
                effectif: 25,
                notation_financiere: 'BBB',
                score_altman: 2.8,
                assurance_rc_montant: 3000000,
                assurance_expiration: '2025-06-30',
                principaux_clients: 'PME, ETI, secteur bancaire',
                
                // Conformité
                certifications: 'ISO 27001, ISO 9001, SOC2 Type II',
                screening_sanctions: 'Aucune alerte',
                date_screening: '2024-09-01',
                pep_status: 'Non',
                antecedents_judiciaires: '',
                notation_esg: 'A',
                indice_corruption: 85,
                conformite_rgpd: 'Conforme',
                
                // Contact & Activité
                adresse: '12 Rue des Entrepreneurs',
                ville: 'Nantes',
                code_postal: '44000',
                pays: 'France',
                risque_geo: 'Faible',
                pays_activite: 'France, Belgique',
                email: 'contact@techsol.fr',
                telephone: '+33 2 40 98 76 54',
                site_web: 'https://techsolutions.fr',
                description_activite: 'Développement logiciel, infogérance, conseil IT',
                notes: 'Certifications de sécurité à jour, équipe compétente'
            },
            {
                // Prestataire de services à risque
                siret: '55566677700003',
                nom: 'Global Trading Partners SA',
                nom_commercial: 'GTP Trading',
                code_nace: '4690Z',
                numero_tva: 'FR55566677700',
                famille_principale: 'Prestataires de services',
                statut: 'En attente de validation',
                date_creation_entite: '2020-01-10',
                
                // Structure juridique
                personne_juridique: 'Morale',
                forme_juridique: 'SA',
                capital_social: 500000,
                societe_mere: 'GTP International Ltd (Îles Caïmans)',
                cotation_bourse: 'Non',
                beneficiaires_effectifs: 'Structures offshore complexes - en cours de vérification',
                dirigeants_cles: 'Robert Chen - PDG - Depuis 2020\nAlexandra Ivanova - DAF - Depuis 2021',
                
                // Financier
                chiffre_affaires: 8500000,
                effectif: 45,
                notation_financiere: 'BB',
                score_altman: 1.9,
                assurance_rc_montant: 1000000,
                assurance_expiration: '2025-03-31',
                principaux_clients: 'Trading international, import-export',
                
                // Conformité
                certifications: '',
                screening_sanctions: 'Alerte faible',
                date_screening: '2024-11-01',
                pep_status: 'Oui - Indirect',
                antecedents_judiciaires: '2022: Enquête douanière (classée sans suite)',
                notation_esg: 'D',
                indice_corruption: 45,
                conformite_rgpd: 'Non conforme',
                
                // Contact & Activité
                adresse: '789 Boulevard International',
                ville: 'Monaco',
                code_postal: '98000',
                pays: 'Monaco',
                risque_geo: 'Élevé',
                pays_activite: 'Monaco, Chine, Russie, Émirats Arabes Unis',
                email: 'info@gtp-trading.mc',
                telephone: '+377 97 12 34 56',
                site_web: 'https://gtp-trading.mc',
                description_activite: 'Négoce international, courtage matières premières',
                notes: 'ATTENTION: Due diligence renforcée requise. Structure offshore complexe. Lien PPE identifié.'
            },
            {
                // Expert-comptable
                siret: '11122233300004',
                nom: 'Cabinet Lefebvre Expertise',
                nom_commercial: 'Lefebvre & Co',
                code_nace: '6920Z',
                numero_tva: 'FR11122233300',
                famille_principale: 'Experts-comptables',
                statut: 'Actif',
                date_creation_entite: '1995-06-12',
                
                // Structure juridique
                personne_juridique: 'Morale',
                forme_juridique: 'SAS',
                capital_social: 80000,
                societe_mere: '',
                cotation_bourse: 'Non',
                beneficiaires_effectifs: 'Pierre Lefebvre (70%), Anne Dubois (30%)',
                dirigeants_cles: 'Pierre Lefebvre - Président - Expert-comptable diplômé - Depuis 1995',
                
                // Financier
                chiffre_affaires: 650000,
                effectif: 8,
                notation_financiere: 'A',
                score_altman: 3.5,
                assurance_rc_montant: 5000000,
                assurance_expiration: '2026-01-31',
                principaux_clients: 'PME, professions libérales, associations',
                
                // Conformité
                certifications: 'Ordre des Experts-Comptables, Qualité Audit',
                screening_sanctions: 'Aucune alerte',
                date_screening: '2024-10-20',
                pep_status: 'Non',
                antecedents_judiciaires: '',
                notation_esg: 'A',
                indice_corruption: 90,
                conformite_rgpd: 'Conforme',
                
                // Contact & Activité
                adresse: '23 Rue des Comptables',
                ville: 'Bordeaux',
                code_postal: '33000',
                pays: 'France',
                risque_geo: 'Faible',
                pays_activite: 'France',
                email: 'contact@lefebvre-expertise.fr',
                telephone: '+33 5 56 78 90 12',
                site_web: 'https://lefebvre-expertise.fr',
                description_activite: 'Expertise comptable, audit, conseil fiscal et social',
                notes: 'Cabinet reconnu, membre de l\'Ordre, assurance professionnelle solide'
            },
            {
                // Sous-traitant construction
                siret: '77788899900005',
                nom: 'Bâti Pro Construction',
                nom_commercial: 'Bâti Pro',
                code_nace: '4120A',
                numero_tva: 'FR77788899900',
                famille_principale: 'Sous-traitants',
                statut: 'Actif',
                date_creation_entite: '2008-11-05',
                
                // Structure juridique
                personne_juridique: 'Morale',
                forme_juridique: 'SAS',
                capital_social: 150000,
                societe_mere: '',
                cotation_bourse: 'Non',
                beneficiaires_effectifs: 'Marc Rousseau (100%)',
                dirigeants_cles: 'Marc Rousseau - Président - Ingénieur BTP - Depuis 2008',
                
                // Financier
                chiffre_affaires: 4200000,
                effectif: 35,
                notation_financiere: 'BBB',
                score_altman: 2.6,
                assurance_rc_montant: 8000000,
                assurance_expiration: '2025-09-30',
                principaux_clients: 'Promoteurs immobiliers, collectivités locales',
                
                // Conformité
                certifications: 'Qualibat, ISO 9001, RGE',
                screening_sanctions: 'Aucune alerte',
                date_screening: '2024-08-15',
                pep_status: 'Non',
                antecedents_judiciaires: '',
                notation_esg: 'B',
                indice_corruption: 78,
                conformite_rgpd: 'Partiellement conforme',
                
                // Contact & Activité
                adresse: '56 Zone Industrielle Nord',
                ville: 'Toulouse',
                code_postal: '31000',
                pays: 'France',
                risque_geo: 'Faible',
                pays_activite: 'France (Occitanie)',
                email: 'contact@batipro.fr',
                telephone: '+33 5 61 22 33 44',
                site_web: 'https://batipro-construction.fr',
                description_activite: 'Construction de bâtiments résidentiels et tertiaires, rénovation',
                notes: 'Qualifications à jour, bonne réputation locale'
            },
            {
                // Consultant freelance
                siret: '99988877700006',
                nom: 'Laurent Garcia Conseil',
                nom_commercial: 'LG Consulting',
                code_nace: '7022Z',
                numero_tva: 'FR99988877700',
                famille_principale: 'Consultants',
                statut: 'Actif',
                date_creation_entite: '2019-04-01',
                
                // Structure juridique
                personne_juridique: 'Physique',
                forme_juridique: 'Auto-entrepreneur',
                capital_social: 0,
                societe_mere: '',
                cotation_bourse: 'Non',
                beneficiaires_effectifs: 'Laurent Garcia (100%)',
                dirigeants_cles: 'Laurent Garcia - Consultant indépendant - Depuis 2019',
                
                // Financier
                chiffre_affaires: 85000,
                effectif: 1,
                notation_financiere: '',
                score_altman: null,
                assurance_rc_montant: 500000,
                assurance_expiration: '2025-04-30',
                principaux_clients: 'PME, startups, associations',
                
                // Conformité
                certifications: '',
                screening_sanctions: 'Aucune alerte',
                date_screening: '2024-07-10',
                pep_status: 'Non',
                antecedents_judiciaires: '',
                notation_esg: 'C',
                indice_corruption: 70,
                conformite_rgpd: 'Conforme',
                
                // Contact & Activité
                adresse: '12 Rue de la Liberté',
                ville: 'Lille',
                code_postal: '59000',
                pays: 'France',
                risque_geo: 'Faible',
                pays_activite: 'France, Belgique',
                email: 'laurent@lgconsulting.fr',
                telephone: '+33 6 12 34 56 78',
                site_web: 'https://lgconsulting.fr',
                description_activite: 'Conseil en stratégie digitale, accompagnement transformation',
                notes: 'Freelance expérimenté, bon track record'
            }
        ];

        console.log(`📦 Création de ${tiersFictifs.length} tiers...`);

        const tiersCreatedIds = [];

        // Créer les tiers
        for (const tierData of tiersFictifs) {
            try {
                const response = await fetch('tables/tiers', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        ...tierData,
                        date_creation: new Date().toISOString()
                    })
                });
                
                if (response.ok) {
                    const created = await response.json();
                    tiersCreatedIds.push(created.id);
                    console.log(`✓ Tiers créé: ${tierData.nom}`);
                } else {
                    console.error(`✗ Erreur pour ${tierData.nom}:`, await response.text());
                }
            } catch (error) {
                console.error(`✗ Erreur:`, error);
            }
        }

        console.log(`\n📊 Création de cotations pour les ${tiersCreatedIds.length} tiers...`);

        // Créer des cotations pour chaque tiers
        for (let i = 0; i < tiersCreatedIds.length; i++) {
            const tiersId = tiersCreatedIds[i];
            const tierData = tiersFictifs[i];
            
            // Créer 1-3 cotations par tiers selon le type
            const cotationsToCreate = [];
            
            // Cotation anticorruption pour certains
            if (['Mandataires', 'Prestataires de services', 'Experts-comptables'].includes(tierData.famille_principale)) {
                cotationsToCreate.push({
                    tiers_id: tiersId,
                    risque: 'Risque anticorruption',
                    famille: tierData.famille_principale,
                    score: tierData.famille_principale === 'Prestataires de services' ? 1 : 2, // GTP = risque élevé
                    raison: 'Due diligence anticorruption',
                    details: 'Évaluation basée sur screening, PPE, géographie',
                    date_cotation: new Date(Date.now() - i * 5000000).toISOString(),
                    utilisateur: 'compliance@entreprise.com'
                });
            }
            
            // Cotation cyber pour IT/Tech
            if (['Fournisseurs', 'Consultants'].includes(tierData.famille_principale)) {
                cotationsToCreate.push({
                    tiers_id: tiersId,
                    risque: 'Risque cyber',
                    famille: tierData.famille_principale,
                    score: tierData.certifications?.includes('ISO 27001') ? 3 : 2,
                    raison: 'Audit sécurité IT',
                    details: 'Évaluation certifications, politique sécurité, conformité',
                    date_cotation: new Date(Date.now() - i * 3000000).toISOString(),
                    utilisateur: 'ciso@entreprise.com'
                });
            }
            
            // Cotation fournisseur
            if (['Fournisseurs', 'Sous-traitants'].includes(tierData.famille_principale)) {
                cotationsToCreate.push({
                    tiers_id: tiersId,
                    risque: 'Risque fournisseur',
                    famille: tierData.famille_principale,
                    score: tierData.notation_financiere === 'A' ? 3 : 2,
                    raison: 'Évaluation fournisseur',
                    details: 'Santé financière, capacité opérationnelle, qualité',
                    date_cotation: new Date(Date.now() - i * 7000000).toISOString(),
                    utilisateur: 'achats@entreprise.com'
                });
            }

            // Créer les cotations
            for (const cotation of cotationsToCreate) {
                try {
                    const response = await fetch('tables/cotations', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(cotation)
                    });
                    
                    if (response.ok) {
                        console.log(`  ✓ Cotation ${cotation.risque} créée`);
                    }
                } catch (error) {
                    console.error(`  ✗ Erreur cotation:`, error);
                }
            }
        }

        console.log('\n📅 Création d\'événements...');

        // Créer quelques événements
        const evenements = [
            {
                tiers_id: tiersCreatedIds[0],
                type: 'Due Diligence initiale',
                date_evenement: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                description: 'Due diligence initiale complète'
            },
            {
                tiers_id: tiersCreatedIds[2],
                type: 'Alerte réglementaire',
                date_evenement: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                description: 'Alerte screening sanctions - Lien PPE identifié'
            },
            {
                tiers_id: tiersCreatedIds[1],
                type: 'Audit de conformité',
                date_evenement: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                description: 'Audit ISO 27001 réussi'
            }
        ];

        for (const event of evenements) {
            try {
                await fetch('tables/evenements', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(event)
                });
                console.log(`✓ Événement créé: ${event.type}`);
            } catch (error) {
                console.error(`✗ Erreur événement:`, error);
            }
        }

        console.log('\n=== ✅ Initialisation terminée avec succès ===');
        console.log(`📊 Résumé:`);
        console.log(`  - ${tiersCreatedIds.length} tiers créés avec données KYS complètes`);
        console.log(`  - Cotations créées selon les profils de risque`);
        console.log(`  - ${evenements.length} événements créés`);
        
        alert('✅ Données de démonstration enrichies créées avec succès !\n\n' +
              `${tiersCreatedIds.length} tiers avec données KYS complètes\n\n` +
              'Rechargez la page (F5) pour voir les données.');
        
    } catch (error) {
        console.error('❌ Erreur lors de l\'initialisation:', error);
        alert('❌ Erreur lors de l\'initialisation. Consultez la console.');
    }
}

// Ajouter un bouton pour lancer l'initialisation
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addInitButton);
} else {
    addInitButton();
}

function addInitButton() {
    // Créer un bouton flottant
    const button = document.createElement('button');
    button.innerHTML = '🔧 Initialiser Données Demo';
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 9999;
        padding: 12px 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        font-size: 14px;
    `;
    button.onmouseover = () => button.style.opacity = '0.9';
    button.onmouseout = () => button.style.opacity = '1';
    button.onclick = initDemoData;
    document.body.appendChild(button);
}
