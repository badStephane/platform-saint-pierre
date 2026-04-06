# Plateforme de Demandes de Messe - Paroisse Saint-Pierre

Une plateforme web simple et sécurisée permettant aux fidèles de demander des messes et de faire des offrandes en ligne, et aux paroisses de gérer les demandes.

## 🎯 Fonctionnalités

### Côté fidèle
- Formulaire de demande de messe simple et intuitif
- Paiement fixe de 4000 FCFA via Stripe
- Confirmation par email après paiement
- Interface responsive (mobile & desktop)

### Côté administration
- Tableau de bord sécurisé pour gérer les demandes
- Suivi des statuts : en attente, payé, validé, célébré
- Gestion des dates de messe
- Export des données

## 🧱 Stack Technique

- **Frontend**: Next.js 14 avec TypeScript et Tailwind CSS
- **Backend**: Node.js avec Express et TypeScript
- **Base de données**: PostgreSQL
- **Paiement**: Stripe (configuré pour FCFA)
- **Authentification**: JWT

## 📦 Prérequis

- Node.js 18+
- PostgreSQL 12+
- Compte Stripe avec clés API

## 🚀 Installation

### 1. Cloner le projet
```bash
git clone <repository-url>
cd platform-saint-pierre
```

### 2. Configurer le backend
```bash
cd backend
npm install
```

Créer le fichier `.env` :
```bash
cp .env.example .env
```

Configurer les variables d'environnement :
```env
# Base de données
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mass_intentions
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe

# Stripe
STRIPE_SECRET_KEY=sk_test_votre_clé_secrète
STRIPE_WEBHOOK_SECRET=whsec_votre_webhook_secret

# JWT
JWT_SECRET=votre_clé_secrète_jwt

# Serveur
PORT=3001
```

### 3. Configurer la base de données
```bash
# Créer la base de données
createdb mass_intentions

# Exécuter les migrations
psql -d mass_intentions -f src/migrations/001_create_tables.sql

# Créer un admin (optionnel)
npm run create-admin
```

### 4. Configurer le frontend
```bash
cd ../frontend
npm install
```

Créer le fichier `.env.local` :
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_votre_clé_publique
```

## 🏃‍♂️ Démarrage rapide

### Option 1: Script automatique (recommandé)

**Linux/macOS :**
```bash
./start-dev.sh
# ou
npm run dev
```

**Windows :**
```bash
start-windows.bat
```

### Option 2: Manuellement

#### Démarrer le backend
```bash
cd backend
npm run dev
```
Le backend sera disponible sur `http://localhost:3001`

#### Démarrer le frontend
```bash
cd frontend
npm run dev
```
Le frontend sera disponible sur `http://localhost:3000`

### Accès
- **Site public** : `http://localhost:3000`
- **Administration** : `http://localhost:3000/admin`
- **API** : `http://localhost:3001/api`
- **Health check** : `http://localhost:3001/health`

## 🔧 Configuration Stripe

### 1. Obtenir les clés API
- Créer un compte Stripe : [stripe.com](https://stripe.com)
- Activer les paiements dans la devise XOF (FCFA)
- Récupérer les clés de test

### 2. Configurer le webhook
- Dans le dashboard Stripe, créer un webhook
- URL : `http://votre-domaine.com/api/payments/webhook`
- Événements à écouter :
  - `payment_intent.succeeded`
  - `payment_intent.payment_failed`

## 🚀 Déploiement

### Déploiement sur VPS

#### 1. Préparation du serveur
```bash
# Mettre à jour le serveur
sudo apt update && sudo apt upgrade -y

# Installer Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installer PostgreSQL
sudo apt install postgresql postgresql-contrib -y

# Installer PM2
sudo npm install -g pm2
```

#### 2. Configurer la base de données
```bash
# Créer utilisateur et base de données
sudo -u postgres psql
CREATE USER mass_intentions_user WITH PASSWORD 'votre_mot_de_passe';
CREATE DATABASE mass_intentions OWNER mass_intentions_user;
GRANT ALL PRIVILEGES ON DATABASE mass_intentions TO mass_intentions_user;
\q
```

#### 3. Déployer le backend
```bash
# Cloner le code
git clone <repository-url> /var/www/mass-intentions
cd /var/www/mass-intentions/backend

# Installer les dépendances
npm install --production

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec les valeurs de production

# Construire le projet
npm run build

# Démarrer avec PM2
pm2 start dist/index.js --name "mass-intentions-api"
pm2 startup
pm2 save
```

#### 4. Déployer le frontend
```bash
cd /var/www/mass-intentions/frontend

# Installer les dépendances
npm install

# Configurer les variables d'environnement
echo "NEXT_PUBLIC_API_URL=https://votre-domaine.com/api" > .env.local
echo "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_votre_clé_publique" >> .env.local

# Construire le projet
npm run build

# Servir avec un serveur web (nginx configuré ci-dessous)
```

#### 5. Configurer Nginx
```bash
sudo apt install nginx -y
```

Créer `/etc/nginx/sites-available/mass-intentions` :
```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    # Frontend
    location / {
        root /var/www/mass-intentions/frontend/.next;
        try_files $uri $uri/ @nextjs;
    }

    location @nextjs {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Activer le site :
```bash
sudo ln -s /etc/nginx/sites-available/mass-intentions /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. Configurer SSL avec Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d votre-domaine.com
```

## 📊 Administration

### Accès admin
- URL : `http://votre-domaine.com/admin`
- Identifiants : configurés lors de l'installation

### Fonctionnalités admin
- Voir toutes les demandes de messe
- Modifier le statut des demandes
- Définir les dates de célébration
- Exporter les données

## 🔒 Sécurité

- Les mots de passe sont hashés avec bcrypt
- Tokens JWT avec expiration
- Validation des entrées utilisateur
- HTTPS obligatoire en production
- Webhooks Stripe signés

## 📧 Configuration Email (Optionnel)

Pour envoyer des emails de confirmation, configurez les variables SMTP dans `.env` :
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre_email@gmail.com
SMTP_PASS=votre_mot_de_passe_app
```

## 🐛 Dépannage

### Problèmes courants
1. **Erreur de connexion à la base de données** : Vérifiez les identifiants PostgreSQL
2. **Erreur Stripe** : Vérifiez que les clés API sont correctes et que XOF est activé
3. **Webhook ne fonctionne pas** : Vérifiez l'URL et la signature du webhook

### Logs
```bash
# Logs backend avec PM2
pm2 logs mass-intentions-api

# Logs Nginx
sudo tail -f /var/log/nginx/error.log
```

## 📞 Support

Pour toute question ou problème, contactez l'administrateur système.

## 📄 Licence

Ce projet est la propriété de la Paroisse Saint-Pierre.
