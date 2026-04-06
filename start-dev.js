#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Couleurs pour la console
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// Vérifier les dépendances
function checkDependencies() {
  log('🔍 Vérification des dépendances...', 'yellow');
  
  if (!fs.existsSync('backend/node_modules')) {
    log('📦 Installation des dépendances backend...', 'cyan');
    spawn('npm', ['install'], { 
      cwd: path.join(__dirname, 'backend'),
      stdio: 'inherit'
    });
  }
  
  if (!fs.existsSync('frontend/node_modules')) {
    log('📦 Installation des dépendances frontend...', 'cyan');
    spawn('npm', ['install'], { 
      cwd: path.join(__dirname, 'frontend'),
      stdio: 'inherit'
    });
  }
}

// Vérifier les fichiers .env
function checkEnvFiles() {
  log('🔧 Vérification des fichiers de configuration...', 'yellow');
  
  if (!fs.existsSync('backend/.env')) {
    log('⚠️  Fichier backend/.env non trouvé. Création à partir de .env.example...', 'yellow');
    fs.copyFileSync('backend/.env.example', 'backend/.env');
    log('📝 Veuillez configurer le fichier backend/.env avec vos clés Stripe et base de données', 'cyan');
  }
  
  if (!fs.existsSync('frontend/.env.local')) {
    log('⚠️  Fichier frontend/.env.local non trouvé. Création...', 'yellow');
    fs.writeFileSync('frontend/.env.local', 
      'NEXT_PUBLIC_API_URL=http://localhost:3001/api\n' +
      'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key\n'
    );
    log('📝 Veuillez configurer le fichier frontend/.env.local avec votre clé Stripe publique', 'cyan');
  }
}

// Fonction principale
async function main() {
  log('🚀 Démarrage des serveurs de développement...', 'bright');
  log('', 'reset');
  
  checkDependencies();
  checkEnvFiles();
  
  log('', 'reset');
  log('🌐 Démarrage des serveurs...', 'green');
  log('   • Frontend: http://localhost:3000', 'blue');
  log('   • Backend:  http://localhost:3001', 'blue');
  log('   • Admin:    http://localhost:3000/admin', 'blue');
  log('', 'reset');
  log('Appuyez sur Ctrl+C pour arrêter les serveurs', 'yellow');
  log('', 'reset');
  
  // Tuer les processus existants sur les ports 3000 et 3001
  try {
    const { spawn } = require('child_process');
    spawn('lsof', ['-ti:3000'], { stdio: 'pipe' }).stdout.on('data', (data) => {
      const pids = data.toString().trim().split('\n');
      pids.forEach(pid => {
        if (pid) {
          spawn('kill', ['-9', pid], { stdio: 'pipe' });
        }
      });
    });
    
    spawn('lsof', ['-ti:3001'], { stdio: 'pipe' }).stdout.on('data', (data) => {
      const pids = data.toString().trim().split('\n');
      pids.forEach(pid => {
        if (pid) {
          spawn('kill', ['-9', pid], { stdio: 'pipe' });
        }
      });
    });
  } catch (error) {
    // Ignorer les erreurs si lsof n'est pas disponible
  }
  
  // Attendre un peu
  setTimeout(() => {
    // Démarrer le backend
    const backend = spawn('npm', ['run', 'dev'], {
      cwd: path.join(__dirname, 'backend'),
      stdio: ['inherit', 'pipe', 'pipe']
    });
    
    backend.stdout.on('data', (data) => {
      log(`[BACKEND] ${data.toString().trim()}`, 'magenta');
    });
    
    backend.stderr.on('data', (data) => {
      log(`[BACKEND ERROR] ${data.toString().trim()}`, 'red');
    });
    
    // Attendre que le backend démarre
    setTimeout(() => {
      // Démarrer le frontend
      const frontend = spawn('npm', ['run', 'dev'], {
        cwd: path.join(__dirname, 'frontend'),
        stdio: ['inherit', 'pipe', 'pipe']
      });
      
      frontend.stdout.on('data', (data) => {
        log(`[FRONTEND] ${data.toString().trim()}`, 'cyan');
      });
      
      frontend.stderr.on('data', (data) => {
        log(`[FRONTEND ERROR] ${data.toString().trim()}`, 'red');
      });
      
      // Gérer l'arrêt
      process.on('SIGINT', () => {
        log('\n🛑 Arrêt des serveurs...', 'yellow');
        backend.kill('SIGINT');
        frontend.kill('SIGINT');
        process.exit(0);
      });
      
      process.on('SIGTERM', () => {
        log('\n🛑 Arrêt des serveurs...', 'yellow');
        backend.kill('SIGTERM');
        frontend.kill('SIGTERM');
        process.exit(0);
      });
      
    }, 3000); // Attendre 3 secondes que le backend démarre
    
  }, 1000);
}

// Gérer les erreurs
process.on('uncaughtException', (error) => {
  log(`❌ Erreur non capturée: ${error.message}`, 'red');
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  log(`❌ Promesse rejetée: ${reason}`, 'red');
  process.exit(1);
});

// Démarrer le script
main();
