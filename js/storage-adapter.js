// ============================================================================
// Storage Adapter - Simulation de l'API Tables avec localStorage
// ============================================================================
// Ce module remplace l'API Tables RESTful par du stockage local
// Compatible avec le code existant sans modification

// Configuration
const STORAGE_PREFIX = 'scoremytp_';
const TABLES = [
    'tiers',
    'relations',
    'parties_prenantes',
    'evenements',
    'criteres',
    'sous_criteres',
    'cotations',
    'utilisateurs'
];

// Initialiser le storage
function initStorage() {
    TABLES.forEach(table => {
        const key = STORAGE_PREFIX + table;
        if (!localStorage.getItem(key)) {
            localStorage.setItem(key, JSON.stringify([]));
        }
    });
    console.log('✅ Storage initialisé');
}

// Générer un UUID
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Lire une table
function getTableData(tableName) {
    const key = STORAGE_PREFIX + tableName;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Écrire dans une table
function setTableData(tableName, data) {
    const key = STORAGE_PREFIX + tableName;
    localStorage.setItem(key, JSON.stringify(data));
}

// Intercepter les requêtes fetch pour simuler l'API
const originalFetch = window.fetch;

window.fetch = function(url, options = {}) {
    // Vérifier si c'est une requête vers tables/
    if (typeof url === 'string' && url.startsWith('tables/')) {
        return handleTableRequest(url, options);
    }
    
    // Sinon, utiliser fetch normal
    return originalFetch.apply(this, arguments);
};

// Gérer les requêtes vers tables/
async function handleTableRequest(url, options) {
    const method = options.method || 'GET';
    const urlParts = url.split('/');
    const tableName = urlParts[1];
    const recordId = urlParts[2];
    
    console.log(`📡 API Simulée: ${method} ${url}`);
    
    try {
        let result;
        
        switch (method) {
            case 'GET':
                result = handleGet(tableName, recordId, url);
                break;
            case 'POST':
                result = await handlePost(tableName, options);
                break;
            case 'PUT':
                result = await handlePut(tableName, recordId, options);
                break;
            case 'PATCH':
                result = await handlePatch(tableName, recordId, options);
                break;
            case 'DELETE':
                result = handleDelete(tableName, recordId);
                break;
            default:
                throw new Error(`Méthode ${method} non supportée`);
        }
        
        // Retourner une réponse simulée
        return new Response(JSON.stringify(result), {
            status: result.status || 200,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
    } catch (error) {
        console.error('❌ Erreur API simulée:', error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
}

// GET - Lire des données
function handleGet(tableName, recordId, url) {
    const data = getTableData(tableName);
    
    if (recordId) {
        // GET d'un enregistrement spécifique
        const record = data.find(r => r.id === recordId);
        if (!record) {
            return { status: 404, error: 'Enregistrement non trouvé' };
        }
        return record;
    } else {
        // GET de toute la table avec pagination
        const urlObj = new URL('http://dummy.com/' + url);
        const page = parseInt(urlObj.searchParams.get('page')) || 1;
        const limit = parseInt(urlObj.searchParams.get('limit')) || 100;
        const search = urlObj.searchParams.get('search') || '';
        const sort = urlObj.searchParams.get('sort') || '';
        
        let filtered = data;
        
        // Filtrer par recherche
        if (search) {
            filtered = filtered.filter(record => {
                return Object.values(record).some(value => {
                    return String(value).toLowerCase().includes(search.toLowerCase());
                });
            });
        }
        
        // Trier
        if (sort) {
            filtered.sort((a, b) => {
                if (a[sort] < b[sort]) return -1;
                if (a[sort] > b[sort]) return 1;
                return 0;
            });
        }
        
        // Pagination
        const start = (page - 1) * limit;
        const end = start + limit;
        const paginated = filtered.slice(start, end);
        
        return {
            data: paginated,
            total: filtered.length,
            page: page,
            limit: limit,
            table: tableName
        };
    }
}

// POST - Créer un enregistrement
async function handlePost(tableName, options) {
    const data = getTableData(tableName);
    const body = JSON.parse(options.body);
    
    // Créer l'enregistrement avec champs système
    const record = {
        id: generateUUID(),
        ...body,
        gs_project_id: 'scoremytp-local',
        gs_table_name: tableName,
        created_at: Date.now(),
        updated_at: Date.now()
    };
    
    data.push(record);
    setTableData(tableName, data);
    
    console.log(`✅ Créé: ${tableName}/${record.id}`);
    return { status: 201, ...record };
}

// PUT - Remplacer un enregistrement
async function handlePut(tableName, recordId, options) {
    const data = getTableData(tableName);
    const body = JSON.parse(options.body);
    const index = data.findIndex(r => r.id === recordId);
    
    if (index === -1) {
        return { status: 404, error: 'Enregistrement non trouvé' };
    }
    
    // Remplacer complètement (garder id et champs système)
    const record = {
        id: recordId,
        ...body,
        gs_project_id: data[index].gs_project_id,
        gs_table_name: tableName,
        created_at: data[index].created_at,
        updated_at: Date.now()
    };
    
    data[index] = record;
    setTableData(tableName, data);
    
    console.log(`✅ Mis à jour (PUT): ${tableName}/${recordId}`);
    return record;
}

// PATCH - Modifier partiellement un enregistrement
async function handlePatch(tableName, recordId, options) {
    const data = getTableData(tableName);
    const body = JSON.parse(options.body);
    const index = data.findIndex(r => r.id === recordId);
    
    if (index === -1) {
        return { status: 404, error: 'Enregistrement non trouvé' };
    }
    
    // Modifier partiellement
    const record = {
        ...data[index],
        ...body,
        updated_at: Date.now()
    };
    
    data[index] = record;
    setTableData(tableName, data);
    
    console.log(`✅ Mis à jour (PATCH): ${tableName}/${recordId}`);
    return record;
}

// DELETE - Supprimer (soft delete)
function handleDelete(tableName, recordId) {
    const data = getTableData(tableName);
    const index = data.findIndex(r => r.id === recordId);
    
    if (index === -1) {
        return { status: 404, error: 'Enregistrement non trouvé' };
    }
    
    // Soft delete (marquer comme supprimé)
    data[index].deleted = true;
    data[index].updated_at = Date.now();
    setTableData(tableName, data);
    
    console.log(`✅ Supprimé (soft): ${tableName}/${recordId}`);
    return { status: 204 };
}

// Réinitialiser toutes les données
function resetAllData() {
    TABLES.forEach(table => {
        const key = STORAGE_PREFIX + table;
        localStorage.removeItem(key);
    });
    initStorage();
    console.log('🔄 Toutes les données réinitialisées');
}

// Export des données (backup)
function exportData() {
    const backup = {};
    TABLES.forEach(table => {
        backup[table] = getTableData(table);
    });
    return JSON.stringify(backup, null, 2);
}

// Import des données (restore)
function importData(jsonString) {
    try {
        const backup = JSON.parse(jsonString);
        Object.keys(backup).forEach(table => {
            if (TABLES.includes(table)) {
                setTableData(table, backup[table]);
            }
        });
        console.log('✅ Données importées');
        return true;
    } catch (error) {
        console.error('❌ Erreur import:', error);
        return false;
    }
}

// Initialiser au chargement
initStorage();

// Exposer les fonctions utilitaires globalement
window.StorageAdapter = {
    reset: resetAllData,
    export: exportData,
    import: importData,
    getTables: () => TABLES,
    getTableData: getTableData
};

console.log('🛡️ ScoreMyTP - Storage Adapter chargé');
console.log('💾 Stockage: localStorage');
console.log('📊 Tables:', TABLES.join(', '));
