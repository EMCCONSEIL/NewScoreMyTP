// Module Cartographie des Risques

// Render Cartographie Section
function renderCartographie() {
    // Populate filters
    populateCartographieFilters();
    
    // Render charts and data
    renderRiskMatrix();
    renderTopRiskFamilies();
    renderCriticalityChart();
    renderCartographieDetail();
}

// Populate filters
function populateCartographieFilters() {
    // Famille filter
    const familleFilter = document.getElementById('carto-famille-filter');
    if (familleFilter) {
        familleFilter.innerHTML = '<option value="">Toutes les familles</option>' +
            APP_CONFIG.FAMILLES_TIERS.map(f => `<option value="${f}">${f}</option>`).join('');
        
        familleFilter.addEventListener('change', renderCartographie);
    }
    
    // Risque filter
    const risqueFilter = document.getElementById('carto-risque-filter');
    if (risqueFilter) {
        risqueFilter.innerHTML = '<option value="">Tous les types de risque</option>' +
            APP_CONFIG.TYPES_RISQUES.map(r => `<option value="${r}">${r}</option>`).join('');
        
        risqueFilter.addEventListener('change', renderCartographie);
    }
}

// Render Risk Matrix Chart
function renderRiskMatrix() {
    const ctx = document.getElementById('riskMatrixChart');
    if (!ctx) return;
    
    // Vérifier si nous avons des données
    if (!state || !state.tiers || !state.cotations) {
        console.warn('Pas de données disponibles pour la cartographie');
        return;
    }

    // Get filters
    const familleFilter = document.getElementById('carto-famille-filter')?.value || '';
    const risqueFilter = document.getElementById('carto-risque-filter')?.value || '';

    // Filter cotations
    let filteredCotations = state.cotations;
    if (familleFilter) {
        const tiersFiltered = state.tiers.filter(t => t.famille_principale === familleFilter);
        const tiersIds = tiersFiltered.map(t => t.id);
        filteredCotations = filteredCotations.filter(c => tiersIds.includes(c.tiers_id));
    }
    if (risqueFilter) {
        filteredCotations = filteredCotations.filter(c => c.risque === risqueFilter);
    }

    // Calculate data by famille and risk type
    const dataByFamille = {};
    
    filteredCotations.forEach(cotation => {
        const tier = state.tiers.find(t => t.id === cotation.tiers_id);
        if (!tier) return;
        
        const famille = tier.famille_principale || 'Non défini';
        if (!dataByFamille[famille]) {
            dataByFamille[famille] = { 0: 0, 1: 0, 2: 0, 3: 0 };
        }
        dataByFamille[famille][cotation.score]++;
    });

    // Prepare chart data
    const familles = Object.keys(dataByFamille).slice(0, 10); // Top 10
    const datasets = [
        {
            label: 'Risque critique',
            data: familles.map(f => dataByFamille[f][0]),
            backgroundColor: '#ef4444'
        },
        {
            label: 'Risque élevé',
            data: familles.map(f => dataByFamille[f][1]),
            backgroundColor: '#f59e0b'
        },
        {
            label: 'Risque modéré',
            data: familles.map(f => dataByFamille[f][2]),
            backgroundColor: '#eab308'
        },
        {
            label: 'Risque faible',
            data: familles.map(f => dataByFamille[f][3]),
            backgroundColor: '#10b981'
        }
    ];

    // Destroy previous chart if exists
    if (window.riskMatrixChart) {
        window.riskMatrixChart.destroy();
    }

    window.riskMatrixChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: familles,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Répartition des risques par famille de tiers'
                }
            },
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

// Render Top Risk Families
function renderTopRiskFamilies() {
    const container = document.getElementById('top-risk-families');
    if (!container) return;
    
    if (!state || !state.tiers || !state.cotations || state.cotations.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">Aucune donnée disponible. Cliquez sur le bouton "Initialiser Données Demo" en bas à droite.</p>';
        return;
    }

    // Calculate risk score by famille
    const familleRisks = {};
    
    state.cotations.forEach(cotation => {
        const tier = state.tiers.find(t => t.id === cotation.tiers_id);
        if (!tier) return;
        
        const famille = tier.famille_principale || 'Non défini';
        if (!familleRisks[famille]) {
            familleRisks[famille] = { total: 0, count: 0, critical: 0 };
        }
        familleRisks[famille].total += cotation.score;
        familleRisks[famille].count++;
        if (cotation.score === 0) familleRisks[famille].critical++;
    });

    // Calculate average and sort
    const familleAvg = Object.entries(familleRisks).map(([famille, data]) => ({
        famille,
        avg: data.total / data.count,
        critical: data.critical,
        count: data.count
    })).sort((a, b) => a.avg - b.avg); // Lower average = higher risk

    const top5 = familleAvg.slice(0, 5);

    if (top5.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">Aucune donnée disponible</p>';
        return;
    }

    container.innerHTML = top5.map(item => {
        const avgScore = item.avg.toFixed(2);
        const criticityLabel = APP_HELPERS.getCriticite(Math.round(item.avg));
        const color = item.avg < 1 ? 'red' : item.avg < 2 ? 'orange' : item.avg < 2.5 ? 'yellow' : 'green';
        
        return `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div class="flex-1">
                    <p class="font-medium text-gray-800">${item.famille}</p>
                    <p class="text-xs text-gray-500">${item.count} évaluation(s) • ${item.critical} critique(s)</p>
                </div>
                <div class="text-right">
                    <div class="px-3 py-1 rounded-full text-xs font-semibold bg-${color}-100 text-${color}-800">
                        ${criticityLabel}
                    </div>
                    <p class="text-xs text-gray-500 mt-1">Score moy: ${avgScore}</p>
                </div>
            </div>
        `;
    }).join('');
}

// Render Criticality Chart
function renderCriticalityChart() {
    const ctx = document.getElementById('criticalityChart');
    if (!ctx) return;
    
    if (!state || !state.tiers) {
        console.warn('Pas de données disponibles');
        return;
    }

    // Calculate criticality distribution
    const criticalityCount = { 'Critique': 0, 'Élevé': 0, 'Moyen': 0, 'Faible': 0, 'Non évalué': 0 };
    
    state.tiers.forEach(tier => {
        const tierCotations = state.cotations.filter(c => c.tiers_id === tier.id);
        if (tierCotations.length === 0) {
            criticalityCount['Non évalué']++;
        } else {
            const globalRisk = APP_HELPERS.calculateGlobalRisk(tierCotations);
            const criticality = APP_HELPERS.getCriticite(globalRisk);
            criticalityCount[criticality]++;
        }
    });

    // Destroy previous chart if exists
    if (window.criticalityChart) {
        window.criticalityChart.destroy();
    }

    window.criticalityChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(criticalityCount),
            datasets: [{
                data: Object.values(criticalityCount),
                backgroundColor: ['#ef4444', '#f59e0b', '#eab308', '#10b981', '#9ca3af'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Render Cartographie Detail
function renderCartographieDetail() {
    const container = document.getElementById('cartographie-detail');
    if (!container) return;
    
    if (!state || !state.tiers || state.tiers.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-database text-6xl text-gray-300 mb-4"></i>
                <p class="text-gray-500 text-lg mb-4">Aucun tiers enregistré</p>
                <p class="text-sm text-gray-400">Créez des tiers dans la section "Tiers" puis initialisez les données de démonstration.</p>
            </div>
        `;
        return;
    }

    // Get filters
    const familleFilter = document.getElementById('carto-famille-filter')?.value || '';
    const risqueFilter = document.getElementById('carto-risque-filter')?.value || '';

    // Group tiers by famille
    const tiersByFamille = {};
    
    state.tiers.forEach(tier => {
        const famille = tier.famille_principale || 'Non défini';
        
        // Apply famille filter
        if (familleFilter && famille !== familleFilter) return;
        
        if (!tiersByFamille[famille]) {
            tiersByFamille[famille] = [];
        }
        tiersByFamille[famille].push(tier);
    });

    if (Object.keys(tiersByFamille).length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-8">Aucun tiers trouvé avec les filtres sélectionnés</p>';
        return;
    }

    container.innerHTML = Object.entries(tiersByFamille).map(([famille, tiers]) => {
        // Calculate statistics for this famille
        const tiersIds = tiers.map(t => t.id);
        let familleCotations = state.cotations.filter(c => tiersIds.includes(c.tiers_id));
        
        // Apply risque filter
        if (risqueFilter) {
            familleCotations = familleCotations.filter(c => c.risque === risqueFilter);
        }

        const criticalCount = familleCotations.filter(c => c.score === 0).length;
        const highCount = familleCotations.filter(c => c.score === 1).length;
        const moderateCount = familleCotations.filter(c => c.score === 2).length;
        const lowCount = familleCotations.filter(c => c.score === 3).length;
        const totalCotations = familleCotations.length;

        return `
            <div class="border border-gray-200 rounded-lg p-4 mb-4">
                <div class="flex items-center justify-between mb-4">
                    <div>
                        <h5 class="text-lg font-semibold text-gray-800">${famille}</h5>
                        <p class="text-sm text-gray-500">${tiers.length} tiers • ${totalCotations} évaluation(s)</p>
                    </div>
                    <button onclick="viewFamilleDetail('${famille}')" class="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Voir détails <i class="fas fa-arrow-right ml-1"></i>
                    </button>
                </div>
                
                <div class="grid grid-cols-4 gap-3">
                    <div class="text-center p-3 bg-red-50 rounded-lg">
                        <div class="text-2xl font-bold text-red-600">${criticalCount}</div>
                        <div class="text-xs text-red-800">Critique</div>
                    </div>
                    <div class="text-center p-3 bg-orange-50 rounded-lg">
                        <div class="text-2xl font-bold text-orange-600">${highCount}</div>
                        <div class="text-xs text-orange-800">Élevé</div>
                    </div>
                    <div class="text-center p-3 bg-yellow-50 rounded-lg">
                        <div class="text-2xl font-bold text-yellow-600">${moderateCount}</div>
                        <div class="text-xs text-yellow-800">Modéré</div>
                    </div>
                    <div class="text-center p-3 bg-green-50 rounded-lg">
                        <div class="text-2xl font-bold text-green-600">${lowCount}</div>
                        <div class="text-xs text-green-800">Faible</div>
                    </div>
                </div>
                
                ${totalCotations === 0 ? '<p class="text-sm text-gray-500 mt-3 text-center">⚠️ Aucune évaluation pour cette famille</p>' : ''}
            </div>
        `;
    }).join('');
}

// View Famille Detail (modal or navigate)
function viewFamilleDetail(famille) {
    // Filter tiers section by famille
    document.getElementById('tiers-search').value = '';
    showSection('tiers');
    
    // Apply famille filter to table
    const filtered = state.tiers.filter(t => t.famille_principale === famille);
    const tbody = document.getElementById('tiers-table');
    
    if (tbody && filtered.length > 0) {
        tbody.innerHTML = filtered.map((tier, index) => {
            const lastCotation = state.cotations
                .filter(c => c.tiers_id === tier.id)
                .sort((a, b) => new Date(b.date_cotation) - new Date(a.date_cotation))[0];
            
            let cotationDisplay = '-';
            let riskBadge = '';
            if (lastCotation) {
                const date = new Date(lastCotation.date_cotation);
                cotationDisplay = date.toLocaleDateString('fr-FR');
                riskBadge = `<span class="score-badge score-${lastCotation.score}">${lastCotation.score}</span>`;
            }

            const statutColors = {
                'Actif': 'bg-green-100 text-green-800',
                'Inactif': 'bg-gray-100 text-gray-800',
                'Prospect': 'bg-blue-100 text-blue-800',
                'En attente de validation': 'bg-yellow-100 text-yellow-800',
                'Suspendu': 'bg-orange-100 text-orange-800',
                'Liste noire': 'bg-red-100 text-red-800'
            };

            return `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4 text-sm text-gray-500">${index + 1}</td>
                    <td class="px-6 py-4 text-sm font-mono text-gray-900">${tier.siret || '-'}</td>
                    <td class="px-6 py-4">
                        <button onclick="viewTier('${tier.id}')" class="text-sm font-medium text-blue-600 hover:text-blue-800">
                            ${tier.nom}
                        </button>
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-500">${tier.famille_principale || '-'}</td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 text-xs rounded-full ${statutColors[tier.statut] || 'bg-gray-100 text-gray-800'}">
                            ${tier.statut || '-'}
                        </span>
                    </td>
                    <td class="px-6 py-4">
                        <div class="flex items-center space-x-2">
                            <span class="text-sm text-gray-500">${cotationDisplay}</span>
                            ${riskBadge}
                        </div>
                    </td>
                    <td class="px-6 py-4 text-center">
                        <button onclick="viewTier('${tier.id}')" class="text-blue-600 hover:text-blue-800 mr-3">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="deleteTier('${tier.id}')" class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }
}
