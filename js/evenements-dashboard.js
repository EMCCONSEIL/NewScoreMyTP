// ============================================================================
// Dashboard des Événements - ScoreMyTP
// ============================================================================
// Gestion avancée des événements avec alertes de réévaluation

// Calculer les tiers nécessitant une réévaluation
function getTiersNeedingReevaluation() {
    const today = new Date();
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    const tiersNeedingReeval = [];
    
    state.tiers.forEach(tier => {
        // Récupérer la dernière cotation pour ce tiers
        const cotations = state.cotations
            .filter(c => c.tiers_id === tier.id)
            .sort((a, b) => new Date(b.date_cotation) - new Date(a.date_cotation));
        
        const lastCotation = cotations[0];
        
        // Déterminer l'urgence
        let urgence = 'critique';
        let joursSansCotation = null;
        let derniereDate = null;
        
        if (lastCotation) {
            derniereDate = new Date(lastCotation.date_cotation);
            joursSansCotation = Math.floor((today - derniereDate) / (1000 * 60 * 60 * 24));
            
            if (joursSansCotation > 730) { // > 2 ans
                urgence = 'critique';
            } else if (joursSansCotation > 365) { // > 1 an
                urgence = 'elevee';
            } else if (joursSansCotation > 330) { // > 11 mois
                urgence = 'moyenne';
            } else {
                return; // Pas besoin de réévaluation
            }
        } else {
            joursSansCotation = 9999; // Jamais évalué
            urgence = 'critique';
        }
        
        tiersNeedingReeval.push({
            tier,
            lastCotation,
            joursSansCotation,
            urgence,
            derniereDate
        });
    });
    
    // Trier par urgence puis par jours
    const urgenceOrder = { critique: 0, elevee: 1, moyenne: 2 };
    tiersNeedingReeval.sort((a, b) => {
        if (urgenceOrder[a.urgence] !== urgenceOrder[b.urgence]) {
            return urgenceOrder[a.urgence] - urgenceOrder[b.urgence];
        }
        return b.joursSansCotation - a.joursSansCotation;
    });
    
    return tiersNeedingReeval;
}

// Statistiques des événements
function getEventStatistics() {
    const today = new Date();
    const thisMonth = today.getMonth();
    const thisYear = today.getFullYear();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1);
    
    const stats = {
        total: state.evenements.length,
        thisMonth: 0,
        lastMonth: 0,
        byType: {},
        upcoming: 0,
        overdue: 0
    };
    
    // Compter par type et période
    APP_CONFIG.TYPES_EVENEMENTS.forEach(type => {
        stats.byType[type] = 0;
    });
    
    state.evenements.forEach(evt => {
        const evtDate = new Date(evt.date_evenement);
        
        // Par mois
        if (evtDate.getMonth() === thisMonth && evtDate.getFullYear() === thisYear) {
            stats.thisMonth++;
        }
        if (evtDate.getMonth() === lastMonth.getMonth() && evtDate.getFullYear() === lastMonth.getFullYear()) {
            stats.lastMonth++;
        }
        
        // Par type
        if (stats.byType[evt.type] !== undefined) {
            stats.byType[evt.type]++;
        }
        
        // À venir
        if (evtDate > today) {
            stats.upcoming++;
        }
        
        // En retard (événements planifiés dans le passé non complétés)
        if (evtDate < today && evt.statut !== 'Terminé') {
            stats.overdue++;
        }
    });
    
    return stats;
}

// Render Dashboard Événements
function renderEventsDashboard() {
    const section = document.getElementById('evenements-section');
    if (!section) return;
    
    const stats = getEventStatistics();
    const tiersToReeval = getTiersNeedingReevaluation();
    
    section.innerHTML = `
        <div class="space-y-6">
            <!-- Header avec bouton -->
            <div class="flex justify-between items-center">
                <div>
                    <h3 class="text-2xl font-bold text-gray-800">Dashboard des Événements</h3>
                    <p class="text-gray-600 mt-1">Suivi des événements et alertes de réévaluation</p>
                </div>
                <button onclick="openEventModal()" class="gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center space-x-2">
                    <i class="fas fa-plus"></i>
                    <span>Nouvel Événement</span>
                </button>
            </div>
            
            <!-- Statistiques KPI -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <!-- Total événements -->
                <div class="bg-white rounded-xl shadow-md p-6 card">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-500 font-medium">Total Événements</p>
                            <p class="text-3xl font-bold text-blue-600 mt-2">${stats.total}</p>
                            <p class="text-xs text-gray-400 mt-1">Tous types confondus</p>
                        </div>
                        <div class="bg-blue-100 p-4 rounded-full">
                            <i class="fas fa-calendar-alt text-2xl text-blue-600"></i>
                        </div>
                    </div>
                </div>
                
                <!-- Ce mois -->
                <div class="bg-white rounded-xl shadow-md p-6 card">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-500 font-medium">Ce Mois-ci</p>
                            <p class="text-3xl font-bold text-green-600 mt-2">${stats.thisMonth}</p>
                            <p class="text-xs text-gray-400 mt-1">
                                ${stats.thisMonth > stats.lastMonth ? 
                                    `<span class="text-green-600">↑ +${stats.thisMonth - stats.lastMonth} vs mois dernier</span>` : 
                                    stats.thisMonth < stats.lastMonth ?
                                    `<span class="text-red-600">↓ -${stats.lastMonth - stats.thisMonth} vs mois dernier</span>` :
                                    `<span class="text-gray-600">= Stable</span>`}
                            </p>
                        </div>
                        <div class="bg-green-100 p-4 rounded-full">
                            <i class="fas fa-calendar-check text-2xl text-green-600"></i>
                        </div>
                    </div>
                </div>
                
                <!-- Réévaluations requises -->
                <div class="bg-white rounded-xl shadow-md p-6 card">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-500 font-medium">Réévaluations Requises</p>
                            <p class="text-3xl font-bold text-orange-600 mt-2">${tiersToReeval.length}</p>
                            <p class="text-xs text-gray-400 mt-1">
                                ${tiersToReeval.filter(t => t.urgence === 'critique').length} critiques
                            </p>
                        </div>
                        <div class="bg-orange-100 p-4 rounded-full">
                            <i class="fas fa-exclamation-triangle text-2xl text-orange-600"></i>
                        </div>
                    </div>
                </div>
                
                <!-- À venir -->
                <div class="bg-white rounded-xl shadow-md p-6 card">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-500 font-medium">Événements À Venir</p>
                            <p class="text-3xl font-bold text-purple-600 mt-2">${stats.upcoming}</p>
                            <p class="text-xs text-gray-400 mt-1">Planifiés</p>
                        </div>
                        <div class="bg-purple-100 p-4 rounded-full">
                            <i class="fas fa-clock text-2xl text-purple-600"></i>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Alertes Réévaluation -->
            ${tiersToReeval.length > 0 ? `
                <div class="bg-white rounded-xl shadow-md p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h4 class="text-lg font-semibold text-gray-800">
                            <i class="fas fa-exclamation-circle text-orange-600 mr-2"></i>
                            Tiers Nécessitant une Réévaluation
                        </h4>
                        <span class="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">
                            ${tiersToReeval.length} tiers
                        </span>
                    </div>
                    
                    <div class="space-y-3">
                        ${tiersToReeval.slice(0, 10).map(item => {
                            const urgenceColors = {
                                critique: { bg: 'bg-red-100', text: 'text-red-800', icon: 'fa-times-circle' },
                                elevee: { bg: 'bg-orange-100', text: 'text-orange-800', icon: 'fa-exclamation-triangle' },
                                moyenne: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: 'fa-exclamation-circle' }
                            };
                            const colors = urgenceColors[item.urgence];
                            
                            return `
                                <div class="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                                    <div class="flex items-center justify-between">
                                        <div class="flex-1">
                                            <div class="flex items-center space-x-3">
                                                <span class="px-3 py-1 ${colors.bg} ${colors.text} rounded-full text-xs font-semibold">
                                                    <i class="fas ${colors.icon} mr-1"></i>
                                                    ${item.urgence.charAt(0).toUpperCase() + item.urgence.slice(1)}
                                                </span>
                                                <h5 class="font-semibold text-gray-800">${item.tier.nom}</h5>
                                                <span class="text-sm text-gray-500">${item.tier.famille}</span>
                                            </div>
                                            <div class="mt-2 flex items-center space-x-4 text-sm text-gray-600">
                                                <span>
                                                    <i class="fas fa-clock mr-1"></i>
                                                    ${item.joursSansCotation === 9999 ? 
                                                        'Jamais évalué' : 
                                                        `Dernière évaluation: ${item.joursSansCotation} jours`}
                                                </span>
                                                ${item.derniereDate ? `
                                                    <span>
                                                        <i class="fas fa-calendar mr-1"></i>
                                                        ${new Date(item.derniereDate).toLocaleDateString('fr-FR')}
                                                    </span>
                                                ` : ''}
                                            </div>
                                        </div>
                                        <div class="flex space-x-2">
                                            <button onclick="viewTierDetail('${item.tier.id}')" 
                                                    class="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition">
                                                <i class="fas fa-eye mr-1"></i>
                                                Voir Tiers
                                            </button>
                                            <button onclick="createReevaluationEvent('${item.tier.id}')" 
                                                    class="px-4 py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition">
                                                <i class="fas fa-star mr-1"></i>
                                                Réévaluer
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    ${tiersToReeval.length > 10 ? `
                        <div class="mt-4 text-center">
                            <button onclick="showAllReevaluations()" class="text-blue-600 hover:text-blue-800 font-semibold">
                                Voir les ${tiersToReeval.length - 10} autres tiers →
                            </button>
                        </div>
                    ` : ''}
                </div>
            ` : `
                <div class="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                    <i class="fas fa-check-circle text-green-600 text-4xl mb-3"></i>
                    <h4 class="text-lg font-semibold text-green-800">Tous les tiers sont à jour !</h4>
                    <p class="text-green-600 mt-2">Aucune réévaluation nécessaire pour le moment.</p>
                </div>
            `}
            
            <!-- Répartition par type -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Graphique par type -->
                <div class="bg-white rounded-xl shadow-md p-6">
                    <h4 class="text-lg font-semibold text-gray-800 mb-4">Événements par Type</h4>
                    <div style="height: 300px;">
                        <canvas id="eventsTypeChart"></canvas>
                    </div>
                </div>
                
                <!-- Liste par type -->
                <div class="bg-white rounded-xl shadow-md p-6">
                    <h4 class="text-lg font-semibold text-gray-800 mb-4">Répartition Détaillée</h4>
                    <div class="space-y-2 max-h-[300px] overflow-y-auto">
                        ${Object.entries(stats.byType)
                            .sort((a, b) => b[1] - a[1])
                            .map(([type, count]) => `
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                    <span class="text-sm font-medium text-gray-700">${type}</span>
                                    <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">${count}</span>
                                </div>
                            `).join('')}
                    </div>
                </div>
            </div>
            
            <!-- Liste des événements récents -->
            <div class="bg-white rounded-xl shadow-md p-6">
                <h4 class="text-lg font-semibold text-gray-800 mb-4">Événements Récents</h4>
                <div id="events-list-dashboard"></div>
            </div>
        </div>
    `;
    
    // Render graphique
    renderEventsTypeChart(stats.byType);
    
    // Render liste événements
    renderEventsListDashboard();
}

// Graphique par type d'événement
function renderEventsTypeChart(byType) {
    const ctx = document.getElementById('eventsTypeChart');
    if (!ctx) return;
    
    const labels = Object.keys(byType);
    const data = Object.values(byType);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
                    '#06b6d4', '#ec4899', '#14b8a6', '#f97316', '#6366f1'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right'
                }
            }
        }
    });
}

// Liste des événements pour le dashboard
function renderEventsListDashboard() {
    const container = document.getElementById('events-list-dashboard');
    if (!container) return;
    
    const recentEvents = state.evenements
        .sort((a, b) => new Date(b.date_evenement) - new Date(a.date_evenement))
        .slice(0, 10);
    
    if (recentEvents.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-calendar text-4xl mb-2"></i>
                <p>Aucun événement enregistré</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiers</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                        <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                    ${recentEvents.map(evt => {
                        const tier = state.tiers.find(t => t.id === evt.tiers_id);
                        return `
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    ${new Date(evt.date_evenement).toLocaleDateString('fr-FR')}
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="text-sm font-medium text-gray-900">${tier ? tier.nom : 'N/A'}</div>
                                    <div class="text-sm text-gray-500">${tier ? tier.famille : ''}</div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <span class="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                        ${evt.type}
                                    </span>
                                </td>
                                <td class="px-6 py-4 text-sm text-gray-500">
                                    ${evt.description.substring(0, 100)}${evt.description.length > 100 ? '...' : ''}
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap text-center text-sm">
                                    <button onclick="viewTierDetail('${evt.tiers_id}')" 
                                            class="text-blue-600 hover:text-blue-800 mr-3">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                    <button onclick="deleteEvent('${evt.id}')" 
                                            class="text-red-600 hover:text-red-800">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Créer un événement de réévaluation
function createReevaluationEvent(tiersId) {
    const tier = state.tiers.find(t => t.id === tiersId);
    if (!tier) return;
    
    // Ouvrir le modal d'événement pré-rempli
    openEventModal(tiersId, 'Réévaluation annuelle');
}

// Voir le détail d'un tiers et ouvrir modal de cotation
function viewTierDetail(tiersId) {
    // Ouvrir le modal de cotation directement
    openCotationModal(tiersId);
}

// Supprimer un événement
async function deleteEvent(eventId) {
    if (!confirm('Supprimer cet événement ?')) return;
    
    try {
        await fetch(`tables/evenements/${eventId}`, {
            method: 'DELETE'
        });
        
        await loadAllData();
        renderEventsDashboard();
        
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
    }
}

console.log('📅 Dashboard Événements chargé');
