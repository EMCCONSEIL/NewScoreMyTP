// Debug script pour cartographie
// Ajouter temporairement dans index.html pour déboguer

// Vérifier si les données sont chargées
console.log('=== DEBUG CARTOGRAPHIE ===');
console.log('Tiers:', state?.tiers?.length || 0);
console.log('Cotations:', state?.cotations?.length || 0);
console.log('State:', state);

// Tester renderCartographie directement
if (typeof renderCartographie === 'function') {
    console.log('renderCartographie existe');
    try {
        renderCartographie();
        console.log('renderCartographie appelé avec succès');
    } catch (e) {
        console.error('Erreur renderCartographie:', e);
    }
} else {
    console.error('renderCartographie n\'existe pas!');
}

// Vérifier les éléments DOM
console.log('riskMatrixChart:', document.getElementById('riskMatrixChart'));
console.log('top-risk-families:', document.getElementById('top-risk-families'));
console.log('criticalityChart:', document.getElementById('criticalityChart'));
console.log('cartographie-detail:', document.getElementById('cartographie-detail'));
