@echo off
title Plateforme Messes - Serveurs de Développement

echo.
echo ========================================
echo   Plateforme de Demandes de Messe
echo   Démarrage des serveurs de développement
echo ========================================
echo.

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installé.
    echo Veuillez installer Node.js depuis https://nodejs.org
    pause
    exit /b 1
)

REM Vérifier les dépendances
echo 📦 Vérification des dépendances...
if not exist "backend\node_modules" (
    echo Installation des dépendances backend...
    cd backend
    npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo Installation des dépendances frontend...
    cd frontend
    npm install
    cd ..
)

REM Vérifier les fichiers .env
if not exist "backend\.env" (
    echo ⚠️  Fichier backend\.env non trouvé. Création à partir de .env.example...
    copy "backend\.env.example" "backend\.env"
    echo 📝 Veuillez configurer le fichier backend\.env avec vos clés Stripe et base de données
)

if not exist "frontend\.env.local" (
    echo ⚠️  Fichier frontend\.env.local non trouvé. Création...
    echo NEXT_PUBLIC_API_URL=http://localhost:3001/api > "frontend\.env.local"
    echo NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key >> "frontend\.env.local"
    echo 📝 Veuillez configurer le fichier frontend\.env.local avec votre clé Stripe publique
)

echo.
echo 🌐 Démarrage des serveurs...
echo    • Frontend: http://localhost:3000
echo    • Backend:  http://localhost:3001
echo    • Admin:    http://localhost:3000/admin
echo.
echo Appuyez sur Ctrl+C pour arrêter les serveurs
echo.

REM Démarrer le backend dans une nouvelle fenêtre
start "Backend Server" cmd /k "cd backend && npm run dev"

REM Attendre 3 secondes
timeout /t 3 /nobreak >nul

REM Démarrer le frontend dans la fenêtre actuelle
cd frontend
npm run dev

echo.
echo 🛑 Serveurs arrêtés
pause
