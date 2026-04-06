#!/bin/bash

# Script pour lancer les serveurs frontend et backend en développement

echo "🚀 Démarrage des serveurs de développement..."

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js d'abord."
    exit 1
fi

# Vérifier si npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Veuillez installer npm d'abord."
    exit 1
fi

# Arrêter les processus existants sur les ports 3000 et 3001
echo "🔄 Arrêt des processus existants..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
lsof -ti:3001 | xargs kill -9 2>/dev/null || true

# Installer les dépendances si nécessaire
echo "📦 Vérification des dépendances..."

if [ ! -d "backend/node_modules" ]; then
    echo "Installation des dépendances backend..."
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "Installation des dépendances frontend..."
    cd frontend && npm install && cd ..
fi

# Vérifier si les fichiers .env existent
if [ ! -f "backend/.env" ]; then
    echo "⚠️  Fichier backend/.env non trouvé. Création à partir de .env.example..."
    cp backend/.env.example backend/.env
    echo "📝 Veuillez configurer le fichier backend/.env avec vos clés Stripe et base de données"
fi

if [ ! -f "frontend/.env.local" ]; then
    echo "⚠️  Fichier frontend/.env.local non trouvé. Création à partir de .env.example..."
    echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > frontend/.env.local
    echo "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key" >> frontend/.env.local
    echo "📝 Veuillez configurer le fichier frontend/.env.local avec votre clé Stripe publique"
fi

echo ""
echo "🌐 Démarrage des serveurs..."
echo "   - Frontend: http://localhost:3000"
echo "   - Backend:  http://localhost:3001"
echo "   - Admin:    http://localhost:3000/admin"
echo ""
echo "Appuyez sur Ctrl+C pour arrêter les serveurs"
echo ""

# Démarrer les deux serveurs en parallèle
# Utiliser concurrently pour une meilleure gestion
if command -v concurrently &> /dev/null; then
    concurrently "cd backend && npm run dev" "cd frontend && npm run dev"
else
    # Alternative: lancer en arrière-plan et capturer les signaux
    trap 'echo "🛑 Arrêt des serveurs..."; kill $BACKEND_PID $FRONTEND_PID; exit' INT TERM
    
    # Démarrer le backend
    echo "🔧 Démarrage du backend..."
    (cd backend && npm run dev) &
    BACKEND_PID=$!
    
    # Attendre un peu que le backend démarre
    echo "⏳ Attente du démarrage du backend..."
    sleep 3
    
    # Démarrer le frontend
    echo "🎨 Démarrage du frontend..."
    (cd frontend && npm run dev) &
    FRONTEND_PID=$!
    
    echo "✅ Les deux serveurs sont en cours d'exécution"
    
    # Attendre les processus
    wait $BACKEND_PID $FRONTEND_PID
fi
