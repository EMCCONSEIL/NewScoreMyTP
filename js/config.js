// Configuration métier - Familles de tiers et types de risques

const APP_CONFIG = {
    // Familles de tiers selon l'activité métier
    FAMILLES_TIERS: [
        'Mandataires',
        'Professionnels de l\'immobilier',
        'Professions réglementées',
        'Avocats',
        'Notaires',
        'Experts-comptables',
        'Fournisseurs',
        'Sous-traitants',
        'Prestataires de services',
        'Clients',
        'Distributeurs',
        'Agents commerciaux',
        'Consultants',
        'Partenaires technologiques',
        'Établissements financiers',
        'Organismes publics',
        'Associations',
        'Autres'
    ],

    // Types de risques pour l'évaluation
    TYPES_RISQUES: [
        'Risque anticorruption',
        'Risque fournisseur',
        'Risque cyber',
        'Risque de conformité',
        'Risque financier',
        'Risque de réputation',
        'Risque opérationnel',
        'Risque juridique',
        'Risque ESG (Environnemental, Social, Gouvernance)',
        'Risque de blanchiment',
        'Risque de fraude',
        'Risque géopolitique'
    ],

    // Niveaux de criticité des tiers
    NIVEAUX_CRITICITE: [
        { value: 'Critique', color: 'red', description: 'Tiers stratégique à surveiller étroitement' },
        { value: 'Élevé', color: 'orange', description: 'Tiers important nécessitant une attention régulière' },
        { value: 'Moyen', color: 'yellow', description: 'Tiers standard avec suivi périodique' },
        { value: 'Faible', color: 'green', description: 'Tiers à faible impact' }
    ],

    // Scores de risque (0 = risque élevé, 3 = risque minimal)
    SCORES_RISQUE: [
        { value: 0, label: 'Risque critique', color: '#ef4444', action: 'Action immédiate requise' },
        { value: 1, label: 'Risque élevé', color: '#f59e0b', action: 'Surveillance renforcée' },
        { value: 2, label: 'Risque modéré', color: '#eab308', action: 'Surveillance standard' },
        { value: 3, label: 'Risque faible', color: '#10b981', action: 'Surveillance allégée' }
    ],

    // Statuts des tiers
    STATUTS_TIERS: [
        'Actif',
        'Inactif',
        'En attente de validation',
        'Suspendu',
        'Liste noire',
        'Prospect'
    ],

    // Types d'événements
    TYPES_EVENEMENTS: [
        'Due Diligence initiale',
        'Réévaluation annuelle',
        'Audit de conformité',
        'Incident signalé',
        'Changement de statut',
        'Modification contractuelle',
        'Alerte réglementaire',
        'Mise à jour documentation',
        'Visite sur site',
        'Renouvellement contrat',
        'Fin de relation'
    ],

    // Critères Due Diligence anticorruption
    CRITERES_ANTICORRUPTION: [
        'Éthique et intégrité',
        'Programme de conformité',
        'Formation anticorruption',
        'Contrôles internes',
        'Vérification des bénéficiaires effectifs',
        'Présence dans pays à risque',
        'Liens avec agents publics',
        'Antécédents judiciaires',
        'Réputation médiatique'
    ],

    // Critères Due Diligence cyber
    CRITERES_CYBER: [
        'Politique de sécurité IT',
        'Certifications (ISO 27001, SOC2...)',
        'Gestion des accès',
        'Chiffrement des données',
        'Sauvegarde et récupération',
        'Plan de continuité',
        'Formation cybersécurité',
        'Gestion des incidents',
        'Conformité RGPD'
    ],

    // Zones géographiques à risque
    ZONES_RISQUE: [
        'Europe',
        'Amérique du Nord',
        'Amérique du Sud',
        'Asie',
        'Moyen-Orient',
        'Afrique',
        'Océanie',
        'Pays sous sanctions',
        'Paradis fiscaux'
    ],

    // Périodicité des réévaluations
    PERIODICITE_REEVALUATION: [
        { label: 'Mensuelle', mois: 1 },
        { label: 'Trimestrielle', mois: 3 },
        { label: 'Semestrielle', mois: 6 },
        { label: 'Annuelle', mois: 12 },
        { label: 'Bisannuelle', mois: 24 }
    ],

    // Seuils d'alerte (en mois)
    SEUILS_ALERTE: {
        COTATION_OBSOLETE: 12, // Cotation de plus de 12 mois
        DOCUMENT_EXPIRE: 3,     // Document expirant dans 3 mois
        INCIDENT_RECENT: 6      // Incident dans les 6 derniers mois
    }
};

// Helper functions
const APP_HELPERS = {
    // Obtenir la couleur selon le score
    getScoreColor: (score) => {
        const scoreObj = APP_CONFIG.SCORES_RISQUE.find(s => s.value === score);
        return scoreObj ? scoreObj.color : '#gray';
    },

    // Obtenir le label selon le score
    getScoreLabel: (score) => {
        const scoreObj = APP_CONFIG.SCORES_RISQUE.find(s => s.value === score);
        return scoreObj ? scoreObj.label : 'Non évalué';
    },

    // Vérifier si une cotation est obsolète
    isCotationObsolete: (dateCotation) => {
        const date = new Date(dateCotation);
        const now = new Date();
        const diffMonths = (now - date) / (1000 * 60 * 60 * 24 * 30);
        return diffMonths > APP_CONFIG.SEUILS_ALERTE.COTATION_OBSOLETE;
    },

    // Calculer le niveau de risque global d'un tiers
    calculateGlobalRisk: (cotations) => {
        if (!cotations || cotations.length === 0) return null;
        
        // Le risque global est le score le plus faible (le plus critique)
        const minScore = Math.min(...cotations.map(c => c.score));
        return minScore;
    },

    // Formater la date en français
    formatDate: (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Obtenir la criticité selon les scores
    getCriticite: (scoreGlobal) => {
        if (scoreGlobal === null || scoreGlobal === undefined) return 'Non évalué';
        if (scoreGlobal === 0) return 'Critique';
        if (scoreGlobal === 1) return 'Élevé';
        if (scoreGlobal === 2) return 'Moyen';
        return 'Faible';
    }
};

// Export pour utilisation dans les autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { APP_CONFIG, APP_HELPERS };
}
