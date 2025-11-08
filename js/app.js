// Global State
let state = {
    tiers: [],
    relations: [],
    parties_prenantes: [],
    evenements: [],
    criteres: [],
    sous_criteres: [],
    cotations: [],
    utilisateurs: [],
    currentTier: null,
    currentUser: { nom: 'Admin', email: 'admin@admin.com' }
};

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    await loadAllData();
    updateDashboard();
    renderAllSections();
});

// Load all data from API
async function loadAllData() {
    try {
        const [tiersRes, relationsRes, partiesRes, eventsRes, criteresRes, sousCriteresRes, cotationsRes, usersRes] = await Promise.all([
            fetch('tables/tiers'),
            fetch('tables/relations'),
            fetch('tables/parties_prenantes'),
            fetch('tables/evenements'),
            fetch('tables/criteres'),
            fetch('tables/sous_criteres'),
            fetch('tables/cotations'),
            fetch('tables/utilisateurs')
        ]);

        state.tiers = (await tiersRes.json()).data || [];
        state.relations = (await relationsRes.json()).data || [];
        state.parties_prenantes = (await partiesRes.json()).data || [];
        state.evenements = (await eventsRes.json()).data || [];
        state.criteres = (await criteresRes.json()).data || [];
        state.sous_criteres = (await sousCriteresRes.json()).data || [];
        state.cotations = (await cotationsRes.json()).data || [];
        state.utilisateurs = (await usersRes.json()).data || [];
    } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
    }
}

// Navigation
function showSection(sectionName) {
    // Update active link
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    event.target.closest('.sidebar-link').classList.add('active');

    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const section = document.getElementById(`${sectionName}-section`);
    section.classList.add('active');

    // Update page title
    const titles = {
        dashboard: { title: 'Tableau de bord', subtitle: 'Vue d\'ensemble de l\'activité' },
        tiers: { title: 'Gestion des Tiers', subtitle: 'Liste des entreprises et partenaires' },
        cartographie: { title: 'Cartographie des Risques', subtitle: 'Vue d\'ensemble des risques par famille' },
        cotations: { title: 'Évaluations des Risques', subtitle: 'Due Diligence et cotations' },
        evenements: { title: 'Événements', subtitle: 'Historique des événements' },
        utilisateurs: { title: 'Utilisateurs', subtitle: 'Gestion des accès' },
        parametrage: { title: 'Paramétrage', subtitle: 'Configuration des critères' }
    };

    document.getElementById('page-title').textContent = titles[sectionName].title;
    document.getElementById('page-subtitle').textContent = titles[sectionName].subtitle;

    // Render specific section
    switch(sectionName) {
        case 'dashboard':
            updateDashboard();
            break;
        case 'tiers':
            renderTiers();
            break;
        case 'cartographie':
            renderCartographie();
            break;
        case 'cotations':
            renderCotations();
            break;
        case 'evenements':
            renderEventsDashboard();
            break;
        case 'utilisateurs':
            renderUtilisateurs();
            break;
        case 'parametrage':
            renderParametrageEnhanced();
            break;
    }
}

// Update Dashboard
function updateDashboard() {
    // Update stats
    document.getElementById('stat-tiers').textContent = state.tiers.length;
    document.getElementById('stat-cotations').textContent = state.cotations.length;
    
    // Calculate alerts (cotations > 1 year)
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    const alerts = state.tiers.filter(tier => {
        const lastCotation = state.cotations
            .filter(c => c.tiers_id === tier.id)
            .sort((a, b) => new Date(b.date_cotation) - new Date(a.date_cotation))[0];
        return !lastCotation || new Date(lastCotation.date_cotation) < oneYearAgo;
    });
    document.getElementById('stat-alertes').textContent = alerts.length;

    // Calculate events this month
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    const monthEvents = state.evenements.filter(e => {
        const d = new Date(e.date_evenement);
        return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    });
    document.getElementById('stat-events').textContent = monthEvents.length;

    // Update charts
    updateScoresChart();
    updateFamilyChart();
    renderRecentCotations();
}

// Update Scores Chart
function updateScoresChart() {
    const ctx = document.getElementById('scoresChart');
    if (!ctx) return;

    const scoreCounts = [0, 0, 0, 0]; // Rouge, Orange, Jaune, Vert
    state.cotations.forEach(c => {
        if (c.score >= 0 && c.score <= 3) {
            scoreCounts[c.score]++;
        }
    });

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Risque élevé', 'Risque moyen', 'Risque faible', 'Risque minimal'],
            datasets: [{
                data: scoreCounts,
                backgroundColor: ['#ef4444', '#f59e0b', '#eab308', '#10b981'],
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

// Update Family Chart
function updateFamilyChart() {
    const ctx = document.getElementById('familyChart');
    if (!ctx) return;

    const familyCounts = {};
    state.tiers.forEach(t => {
        const famille = t.famille_principale || 'Non défini';
        familyCounts[famille] = (familyCounts[famille] || 0) + 1;
    });

    const labels = Object.keys(familyCounts);
    const data = Object.values(familyCounts);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Nombre de tiers',
                data: data,
                backgroundColor: '#3b82f6',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

// Render Recent Cotations
function renderRecentCotations() {
    const container = document.getElementById('recent-cotations');
    if (!container) return;

    const recent = [...state.cotations]
        .sort((a, b) => new Date(b.date_cotation) - new Date(a.date_cotation))
        .slice(0, 10);

    if (recent.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-8">Aucune cotation pour le moment</p>';
        return;
    }

    container.innerHTML = `
        <table class="w-full">
            <thead class="bg-gray-50">
                <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiers</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Risque</th>
                    <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Score</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
                ${recent.map(c => {
                    const tier = state.tiers.find(t => t.id === c.tiers_id);
                    const tierName = tier ? tier.nom : 'Inconnu';
                    const date = new Date(c.date_cotation).toLocaleDateString('fr-FR');
                    
                    return `
                        <tr>
                            <td class="px-6 py-4 text-sm font-medium text-gray-900">${tierName}</td>
                            <td class="px-6 py-4 text-sm text-gray-500">${c.risque}</td>
                            <td class="px-6 py-4 text-center">
                                <span class="score-badge score-${c.score}">${c.score}</span>
                            </td>
                            <td class="px-6 py-4 text-sm text-gray-500">${date}</td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

// Render all sections
function renderAllSections() {
    renderTiers();
    renderEvenements();
    renderCotations();
    renderUtilisateurs();
    renderCriteres();
}

// Render Tiers
function renderTiers() {
    const tbody = document.getElementById('tiers-table');
    if (!tbody) return;

    if (state.tiers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-8 text-center text-gray-500">
                    <i class="fas fa-building text-4xl mb-2 block text-gray-300"></i>
                    Aucun tiers enregistré
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = state.tiers.map((tier, index) => {
        const lastCotation = state.cotations
            .filter(c => c.tiers_id === tier.id)
            .sort((a, b) => new Date(b.date_cotation) - new Date(a.date_cotation))[0];
        
        let cotationDisplay = '-';
        if (lastCotation) {
            const date = new Date(lastCotation.date_cotation);
            cotationDisplay = date.toLocaleDateString('fr-FR');
        }

        const statutColors = {
            'Actif': 'bg-green-100 text-green-800',
            'Inactif': 'bg-gray-100 text-gray-800',
            'Prospect': 'bg-blue-100 text-blue-800'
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
                <td class="px-6 py-4 text-sm text-gray-500">${cotationDisplay}</td>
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

// Render Événements
function renderEvenements() {
    const container = document.getElementById('events-list');
    if (!container) return;

    if (state.evenements.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-calendar-alt text-6xl text-gray-300 mb-4"></i>
                <p class="text-gray-500 text-lg">Aucun événement enregistré</p>
            </div>
        `;
        return;
    }

    const sorted = [...state.evenements].sort((a, b) => new Date(b.date_evenement) - new Date(a.date_evenement));

    container.innerHTML = sorted.map(event => {
        const tier = state.tiers.find(t => t.id === event.tiers_id);
        const tierName = tier ? tier.nom : 'Tiers inconnu';
        const date = new Date(event.date_evenement).toLocaleDateString('fr-FR');

        return `
            <div class="bg-white rounded-xl shadow-md p-6 card">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center space-x-3">
                        <div class="bg-blue-100 p-3 rounded-full">
                            <i class="fas fa-calendar-day text-blue-600"></i>
                        </div>
                        <div>
                            <h4 class="font-semibold text-gray-800">${event.type}</h4>
                            <p class="text-sm text-gray-500">${date}</p>
                        </div>
                    </div>
                    <button onclick="deleteEvent('${event.id}')" class="text-red-600 hover:text-red-800">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <p class="text-sm text-gray-600 mb-3">${tierName}</p>
                <p class="text-sm text-gray-700">${event.description || ''}</p>
            </div>
        `;
    }).join('');
}

// Render Cotations
function renderCotations() {
    // Populate filter first
    const filterSelect = document.getElementById('cotation-filter');
    if (filterSelect && filterSelect.options.length === 0) {
        filterSelect.innerHTML = '<option value="">Tous les types de risque</option>' +
            APP_CONFIG.TYPES_RISQUES.map(r => `<option value="${r}">${r}</option>`).join('');
    }
    
    const tbody = document.getElementById('cotations-table');
    if (!tbody) return;

    const filter = filterSelect?.value || '';
    let filtered = state.cotations;
    if (filter) {
        filtered = filtered.filter(c => c.risque === filter);
    }

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="px-6 py-8 text-center text-gray-500">
                    <i class="fas fa-star text-4xl mb-2 block text-gray-300"></i>
                    Aucune cotation enregistrée
                </td>
            </tr>
        `;
        return;
    }

    const sorted = [...filtered].sort((a, b) => new Date(b.date_cotation) - new Date(a.date_cotation));

    tbody.innerHTML = sorted.map(cotation => {
        const tier = state.tiers.find(t => t.id === cotation.tiers_id);
        const tierName = tier ? tier.nom : 'Inconnu';
        const date = new Date(cotation.date_cotation).toLocaleDateString('fr-FR');

        return `
            <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm font-medium text-gray-900">${tierName}</td>
                <td class="px-6 py-4 text-sm text-gray-500">${cotation.risque}</td>
                <td class="px-6 py-4 text-sm text-gray-500">${cotation.famille}</td>
                <td class="px-6 py-4 text-sm text-gray-500">${cotation.raison}</td>
                <td class="px-6 py-4 text-center">
                    <span class="score-badge score-${cotation.score}">${cotation.score}</span>
                </td>
                <td class="px-6 py-4 text-sm text-gray-500">${date}</td>
                <td class="px-6 py-4 text-sm text-gray-500">${cotation.utilisateur || '-'}</td>
                <td class="px-6 py-4 text-center">
                    <button onclick="deleteCotation('${cotation.id}')" class="text-red-600 hover:text-red-800">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Render Utilisateurs
function renderUtilisateurs() {
    const tbody = document.getElementById('users-table');
    if (!tbody) return;

    if (state.utilisateurs.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="px-6 py-8 text-center text-gray-500">
                    <i class="fas fa-users text-4xl mb-2 block text-gray-300"></i>
                    Aucun utilisateur enregistré
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = state.utilisateurs.map(user => {
        const fullName = `${user.civilite} ${user.prenom} ${user.nom}`;
        return `
            <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm font-medium text-gray-900">${fullName}</td>
                <td class="px-6 py-4 text-sm text-gray-500">${user.email}</td>
                <td class="px-6 py-4 text-center">
                    <i class="fas fa-${user.est_admin ? 'check-circle text-green-600' : 'times-circle text-gray-300'}"></i>
                </td>
                <td class="px-6 py-4 text-center">
                    <i class="fas fa-${user.peut_parametrer ? 'check-circle text-green-600' : 'times-circle text-gray-300'}"></i>
                </td>
                <td class="px-6 py-4 text-center">
                    <i class="fas fa-${user.peut_coter ? 'check-circle text-green-600' : 'times-circle text-gray-300'}"></i>
                </td>
                <td class="px-6 py-4 text-center">
                    <button onclick="deleteUser('${user.id}')" class="text-red-600 hover:text-red-800">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Render Critères
function renderCriteres() {
    const container = document.getElementById('criteres-list');
    if (!container) return;

    if (state.criteres.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-list-ul text-6xl text-gray-300 mb-4"></i>
                <p class="text-gray-500 text-lg">Aucun critère défini</p>
            </div>
        `;
        return;
    }

    const groupedByRisque = {};
    state.criteres.forEach(c => {
        if (!groupedByRisque[c.risque]) {
            groupedByRisque[c.risque] = [];
        }
        groupedByRisque[c.risque].push(c);
    });

    container.innerHTML = Object.entries(groupedByRisque).map(([risque, criteres]) => `
        <div class="border border-gray-200 rounded-lg p-4">
            <h4 class="font-semibold text-lg text-gray-800 mb-3">${risque}</h4>
            <div class="space-y-2">
                ${criteres.map(c => `
                    <div class="flex items-center justify-between bg-gray-50 p-3 rounded">
                        <div class="flex-1">
                            <p class="font-medium text-gray-800">${c.nom}</p>
                            <p class="text-sm text-gray-500">Famille: ${c.famille} • Poids: ${c.poids}</p>
                        </div>
                        <button onclick="deleteCritere('${c.id}')" class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Delete Functions
async function deleteTier(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce tiers ?')) return;
    try {
        await fetch(`tables/tiers/${id}`, { method: 'DELETE' });
        await loadAllData();
        renderTiers();
        updateDashboard();
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function deleteEvent(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) return;
    try {
        await fetch(`tables/evenements/${id}`, { method: 'DELETE' });
        await loadAllData();
        renderEvenements();
        updateDashboard();
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function deleteCotation(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette cotation ?')) return;
    try {
        await fetch(`tables/cotations/${id}`, { method: 'DELETE' });
        await loadAllData();
        renderCotations();
        updateDashboard();
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function deleteUser(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return;
    try {
        await fetch(`tables/utilisateurs/${id}`, { method: 'DELETE' });
        await loadAllData();
        renderUtilisateurs();
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function deleteCritere(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce critère ?')) return;
    try {
        await fetch(`tables/criteres/${id}`, { method: 'DELETE' });
        await loadAllData();
        renderCriteres();
    } catch (error) {
        console.error('Erreur:', error);
    }
}

// View Tier Detail
function viewTier(id) {
    // Utiliser le nouveau modal KYS enrichi
    viewTiersKYSDetail(id);
}

// Search Tiers
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('tiers-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = state.tiers.filter(t => 
                t.nom?.toLowerCase().includes(query) || 
                t.siret?.includes(query)
            );
            // Re-render with filtered data
            const tbody = document.getElementById('tiers-table');
            if (tbody) {
                // Implementation similar to renderTiers() but with filtered data
            }
        });
    }

    // Filter cotations
    const cotationFilter = document.getElementById('cotation-filter');
    if (cotationFilter) {
        cotationFilter.addEventListener('change', renderCotations);
    }
});
