# ============================================================================
# Script d'Initialisation Git pour TiersGuard (PowerShell)
# ============================================================================
# Ce script automatise la création d'un dépôt Git local sur Windows
# Usage: .\init-git.ps1
# ============================================================================

# Activer les erreurs strictes
$ErrorActionPreference = "Stop"

# Fonction pour afficher des messages colorés
function Print-Info {
    param([string]$Message)
    Write-Host "ℹ️  $Message" -ForegroundColor Blue
}

function Print-Success {
    param([string]$Message)
    Write-Host "✅ $Message" -ForegroundColor Green
}

function Print-Warning {
    param([string]$Message)
    Write-Host "⚠️  $Message" -ForegroundColor Yellow
}

function Print-Error {
    param([string]$Message)
    Write-Host "❌ $Message" -ForegroundColor Red
}

function Print-Header {
    param([string]$Message)
    Write-Host ""
    Write-Host "============================================" -ForegroundColor Blue
    Write-Host $Message -ForegroundColor Blue
    Write-Host "============================================" -ForegroundColor Blue
    Write-Host ""
}

# ============================================================================
# Vérifications initiales
# ============================================================================

Print-Header "🛡️  TiersGuard - Initialisation Git"

# Vérifier que Git est installé
Print-Info "Vérification de Git..."
try {
    $gitVersion = git --version
    Print-Success "Git est installé ($gitVersion)"
} catch {
    Print-Error "Git n'est pas installé. Téléchargez-le depuis https://git-scm.com"
    exit 1
}

# Vérifier que nous sommes dans le bon dossier
Print-Info "Vérification du dossier..."
if (-not (Test-Path "index.html")) {
    Print-Error "index.html non trouvé. Êtes-vous dans le dossier TiersGuard ?"
    exit 1
}
Print-Success "Dossier correct ($PWD)"

# ============================================================================
# Configuration Git
# ============================================================================

Print-Header "⚙️  Configuration Git"

# Demander le nom de l'utilisateur
$GitUserName = Read-Host "Entrez votre nom (pour Git)"
if ([string]::IsNullOrWhiteSpace($GitUserName)) {
    Print-Error "Le nom est requis"
    exit 1
}

# Demander l'email de l'utilisateur
$GitUserEmail = Read-Host "Entrez votre email (pour Git)"
if ([string]::IsNullOrWhiteSpace($GitUserEmail)) {
    Print-Error "L'email est requis"
    exit 1
}

# Configurer Git
Print-Info "Configuration de Git..."
git config --global user.name "$GitUserName"
git config --global user.email "$GitUserEmail"
Print-Success "Configuration Git effectuée"
Print-Info "  Nom: $GitUserName"
Print-Info "  Email: $GitUserEmail"

# ============================================================================
# Initialisation du dépôt
# ============================================================================

Print-Header "📦 Initialisation du Dépôt Git"

# Vérifier si déjà un dépôt Git
if (Test-Path ".git") {
    Print-Warning "Un dépôt Git existe déjà dans ce dossier"
    $Reinit = Read-Host "Voulez-vous le réinitialiser ? (y/N)"
    if ($Reinit -eq "y" -or $Reinit -eq "Y") {
        Print-Info "Suppression du dépôt existant..."
        Remove-Item -Recurse -Force ".git"
        Print-Success "Dépôt supprimé"
    } else {
        Print-Info "Conservation du dépôt existant"
        exit 0
    }
}

# Initialiser Git
Print-Info "Initialisation du dépôt Git..."
git init
Print-Success "Dépôt Git initialisé"

# ============================================================================
# Premier commit
# ============================================================================

Print-Header "📝 Premier Commit"

# Ajouter tous les fichiers
Print-Info "Ajout des fichiers..."
git add .

# Vérifier les fichiers ajoutés
$FileCount = (git status --porcelain).Count
Print-Success "$FileCount fichiers ajoutés"

# Créer le commit initial
Print-Info "Création du commit initial..."
git commit -m @"
feat: initial commit - TiersGuard v2.1.0 with grid paramétrage

- Interface grille de paramétrage unifiée
- 4 templates pré-configurés (37 critères)
- Guides de notation intégrés (scores 0-3)
- Validation automatique des poids
- Documentation complète (11 fichiers)
- 8 tables de données interconnectées
- 18 familles de tiers
- 12 types de risques
- Module cartographie des risques
- 137KB de code JavaScript modulaire
"@

Print-Success "Commit initial créé"

# ============================================================================
# Configuration de la branche principale
# ============================================================================

Print-Header "🌿 Configuration de la Branche"

# Renommer en 'main'
Print-Info "Renommage de la branche en 'main'..."
git branch -M main
Print-Success "Branche renommée en 'main'"

# ============================================================================
# Affichage du statut
# ============================================================================

Print-Header "📊 Statut du Dépôt"

# Afficher l'historique
Print-Info "Historique des commits :"
git log --oneline --decorate

# Afficher le statut
Write-Host ""
Print-Info "Statut Git :"
git status

# ============================================================================
# Instructions suivantes
# ============================================================================

Print-Header "🚀 Prochaines Étapes"

Write-Host ""
Write-Host "Votre dépôt Git local est prêt ! ✅"
Write-Host ""
Write-Host "Pour pousser vers GitHub :"
Write-Host ""
Write-Host "1️⃣  Créez un nouveau repository sur GitHub :"
Write-Host "   https://github.com/new"
Write-Host "   Nom: tiersguard"
Write-Host "   ⚠️  Ne cochez PAS 'Add README' ou '.gitignore'"
Write-Host ""
Write-Host "2️⃣  Liez votre dépôt local à GitHub :" -ForegroundColor Green
Write-Host "   git remote add origin https://github.com/[votre-username]/tiersguard.git" -ForegroundColor Green
Write-Host ""
Write-Host "3️⃣  Poussez votre code :" -ForegroundColor Green
Write-Host "   git push -u origin main" -ForegroundColor Green
Write-Host ""
Write-Host "📖 Guide complet : Consultez GIT-SETUP.md"
Write-Host ""

# ============================================================================
# Demander si on veut configurer le remote maintenant
# ============================================================================

Write-Host ""
$ConfigureRemote = Read-Host "Voulez-vous configurer le remote GitHub maintenant ? (y/N)"

if ($ConfigureRemote -eq "y" -or $ConfigureRemote -eq "Y") {
    Print-Header "🔗 Configuration du Remote GitHub"
    
    # Demander l'URL du repository GitHub
    Write-Host ""
    Write-Host "Créez d'abord votre repository sur GitHub, puis copiez l'URL."
    Write-Host "Format: https://github.com/[votre-username]/tiersguard.git"
    Write-Host ""
    $GitHubUrl = Read-Host "Entrez l'URL de votre repository GitHub"
    
    if ([string]::IsNullOrWhiteSpace($GitHubUrl)) {
        Print-Error "URL requise"
        exit 1
    }
    
    # Ajouter le remote
    Print-Info "Ajout du remote 'origin'..."
    git remote add origin $GitHubUrl
    Print-Success "Remote configuré"
    
    # Vérifier le remote
    Print-Info "Vérification du remote..."
    git remote -v
    
    # Demander si on veut pousser maintenant
    Write-Host ""
    $PushNow = Read-Host "Voulez-vous pousser vers GitHub maintenant ? (y/N)"
    
    if ($PushNow -eq "y" -or $PushNow -eq "Y") {
        Print-Info "Push vers GitHub..."
        git push -u origin main
        Print-Success "Code poussé vers GitHub !"
        
        # Afficher l'URL du repository
        $RepoUrl = $GitHubUrl -replace '\.git$', ''
        Write-Host ""
        Write-Host "🎉 Votre projet est en ligne !"
        Write-Host "📍 URL : $RepoUrl"
        Write-Host ""
    } else {
        Print-Info "Vous pouvez pousser plus tard avec:"
        Write-Host "   git push -u origin main" -ForegroundColor Green
    }
} else {
    Print-Info "Configuration du remote ignorée"
    Write-Host "Vous pouvez le faire plus tard avec les commandes ci-dessus"
}

# ============================================================================
# Récapitulatif final
# ============================================================================

Print-Header "✅ Initialisation Terminée"

Write-Host ""
Write-Host "Votre dépôt Git est configuré avec :"
Write-Host "  📦 Commit initial créé"
Write-Host "  🌿 Branche 'main' active"
Write-Host "  👤 Utilisateur: $GitUserName <$GitUserEmail>"
if (-not [string]::IsNullOrWhiteSpace($GitHubUrl)) {
    Write-Host "  🔗 Remote: $GitHubUrl"
}
Write-Host ""
Write-Host "📚 Documentation disponible :"
Write-Host "  - GIT-SETUP.md : Guide complet Git/GitHub"
Write-Host "  - CONTRIBUTING.md : Guide de contribution"
Write-Host "  - README.md : Documentation du projet"
Write-Host ""
Write-Host "🛡️  TiersGuard - Prêt pour GitHub !"
Write-Host ""
