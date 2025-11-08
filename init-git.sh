#!/bin/bash

# ============================================================================
# Script d'Initialisation Git pour TiersGuard
# ============================================================================
# Ce script automatise la création d'un dépôt Git local
# Usage: ./init-git.sh
# ============================================================================

set -e  # Arrêter en cas d'erreur

# Couleurs pour les messages
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction pour afficher des messages colorés
print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_header() {
    echo ""
    echo -e "${BLUE}============================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}============================================${NC}"
    echo ""
}

# ============================================================================
# Vérifications initiales
# ============================================================================

print_header "🛡️  TiersGuard - Initialisation Git"

# Vérifier que Git est installé
print_info "Vérification de Git..."
if ! command -v git &> /dev/null; then
    print_error "Git n'est pas installé. Installez-le depuis https://git-scm.com"
    exit 1
fi
print_success "Git est installé ($(git --version))"

# Vérifier que nous sommes dans le bon dossier
print_info "Vérification du dossier..."
if [ ! -f "index.html" ]; then
    print_error "index.html non trouvé. Êtes-vous dans le dossier TiersGuard ?"
    exit 1
fi
print_success "Dossier correct ($(pwd))"

# ============================================================================
# Configuration Git
# ============================================================================

print_header "⚙️  Configuration Git"

# Demander le nom de l'utilisateur
read -p "Entrez votre nom (pour Git) : " GIT_USER_NAME
if [ -z "$GIT_USER_NAME" ]; then
    print_error "Le nom est requis"
    exit 1
fi

# Demander l'email de l'utilisateur
read -p "Entrez votre email (pour Git) : " GIT_USER_EMAIL
if [ -z "$GIT_USER_EMAIL" ]; then
    print_error "L'email est requis"
    exit 1
fi

# Configurer Git
print_info "Configuration de Git..."
git config --global user.name "$GIT_USER_NAME"
git config --global user.email "$GIT_USER_EMAIL"
print_success "Configuration Git effectuée"
print_info "  Nom: $GIT_USER_NAME"
print_info "  Email: $GIT_USER_EMAIL"

# ============================================================================
# Initialisation du dépôt
# ============================================================================

print_header "📦 Initialisation du Dépôt Git"

# Vérifier si déjà un dépôt Git
if [ -d ".git" ]; then
    print_warning "Un dépôt Git existe déjà dans ce dossier"
    read -p "Voulez-vous le réinitialiser ? (y/N) : " REINIT
    if [[ $REINIT =~ ^[Yy]$ ]]; then
        print_info "Suppression du dépôt existant..."
        rm -rf .git
        print_success "Dépôt supprimé"
    else
        print_info "Conservation du dépôt existant"
        exit 0
    fi
fi

# Initialiser Git
print_info "Initialisation du dépôt Git..."
git init
print_success "Dépôt Git initialisé"

# ============================================================================
# Premier commit
# ============================================================================

print_header "📝 Premier Commit"

# Ajouter tous les fichiers
print_info "Ajout des fichiers..."
git add .

# Vérifier les fichiers ajoutés
FILE_COUNT=$(git status --porcelain | wc -l)
print_success "$FILE_COUNT fichiers ajoutés"

# Créer le commit initial
print_info "Création du commit initial..."
git commit -m "feat: initial commit - TiersGuard v2.1.0 with grid paramétrage

- Interface grille de paramétrage unifiée
- 4 templates pré-configurés (37 critères)
- Guides de notation intégrés (scores 0-3)
- Validation automatique des poids
- Documentation complète (11 fichiers)
- 8 tables de données interconnectées
- 18 familles de tiers
- 12 types de risques
- Module cartographie des risques
- 137KB de code JavaScript modulaire"

print_success "Commit initial créé"

# ============================================================================
# Configuration de la branche principale
# ============================================================================

print_header "🌿 Configuration de la Branche"

# Renommer en 'main'
print_info "Renommage de la branche en 'main'..."
git branch -M main
print_success "Branche renommée en 'main'"

# ============================================================================
# Affichage du statut
# ============================================================================

print_header "📊 Statut du Dépôt"

# Afficher l'historique
print_info "Historique des commits :"
git log --oneline --decorate

# Afficher le statut
echo ""
print_info "Statut Git :"
git status

# ============================================================================
# Instructions suivantes
# ============================================================================

print_header "🚀 Prochaines Étapes"

echo ""
echo "Votre dépôt Git local est prêt ! ✅"
echo ""
echo "Pour pousser vers GitHub :"
echo ""
echo "1️⃣  Créez un nouveau repository sur GitHub :"
echo "   https://github.com/new"
echo "   Nom: tiersguard"
echo "   ⚠️  Ne cochez PAS 'Add README' ou '.gitignore'"
echo ""
echo "2️⃣  Liez votre dépôt local à GitHub :"
echo -e "   ${GREEN}git remote add origin https://github.com/[votre-username]/tiersguard.git${NC}"
echo ""
echo "3️⃣  Poussez votre code :"
echo -e "   ${GREEN}git push -u origin main${NC}"
echo ""
echo "📖 Guide complet : Consultez GIT-SETUP.md"
echo ""

# ============================================================================
# Demander si on veut configurer le remote maintenant
# ============================================================================

echo ""
read -p "Voulez-vous configurer le remote GitHub maintenant ? (y/N) : " CONFIGURE_REMOTE

if [[ $CONFIGURE_REMOTE =~ ^[Yy]$ ]]; then
    print_header "🔗 Configuration du Remote GitHub"
    
    # Demander l'URL du repository GitHub
    echo ""
    echo "Créez d'abord votre repository sur GitHub, puis copiez l'URL."
    echo "Format: https://github.com/[votre-username]/tiersguard.git"
    echo ""
    read -p "Entrez l'URL de votre repository GitHub : " GITHUB_URL
    
    if [ -z "$GITHUB_URL" ]; then
        print_error "URL requise"
        exit 1
    fi
    
    # Ajouter le remote
    print_info "Ajout du remote 'origin'..."
    git remote add origin "$GITHUB_URL"
    print_success "Remote configuré"
    
    # Vérifier le remote
    print_info "Vérification du remote..."
    git remote -v
    
    # Demander si on veut pousser maintenant
    echo ""
    read -p "Voulez-vous pousser vers GitHub maintenant ? (y/N) : " PUSH_NOW
    
    if [[ $PUSH_NOW =~ ^[Yy]$ ]]; then
        print_info "Push vers GitHub..."
        git push -u origin main
        print_success "Code poussé vers GitHub !"
        
        # Afficher l'URL du repository
        REPO_URL=$(echo "$GITHUB_URL" | sed 's/\.git$//')
        echo ""
        echo "🎉 Votre projet est en ligne !"
        echo "📍 URL : $REPO_URL"
        echo ""
    else
        print_info "Vous pouvez pousser plus tard avec:"
        echo -e "   ${GREEN}git push -u origin main${NC}"
    fi
else
    print_info "Configuration du remote ignorée"
    echo "Vous pouvez le faire plus tard avec les commandes ci-dessus"
fi

# ============================================================================
# Récapitulatif final
# ============================================================================

print_header "✅ Initialisation Terminée"

echo ""
echo "Votre dépôt Git est configuré avec :"
echo "  📦 Commit initial créé"
echo "  🌿 Branche 'main' active"
echo "  👤 Utilisateur: $GIT_USER_NAME <$GIT_USER_EMAIL>"
if [ -n "$GITHUB_URL" ]; then
    echo "  🔗 Remote: $GITHUB_URL"
fi
echo ""
echo "📚 Documentation disponible :"
echo "  - GIT-SETUP.md : Guide complet Git/GitHub"
echo "  - CONTRIBUTING.md : Guide de contribution"
echo "  - README.md : Documentation du projet"
echo ""
echo "🛡️  TiersGuard - Prêt pour GitHub !"
echo ""

exit 0
