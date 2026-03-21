# ARIA Label Manager

Socle applicatif sécurisé pour un label musical indépendant avec :

- authentification par session et rôles `admin`, `manager`, `assistant`
- protection CSRF sur les écritures
- limitation de débit HTTP
- schéma PostgreSQL-ready
- séparation métier entre `œuvres` et `enregistrements`
- centre de tâches agentiques
- modules contrats, marketing, subventions, claims et finance
- journal d’activité et audit log append-only côté application

## Modes

### `APP_MODE=demo`

- base PostgreSQL émulée en mémoire via `pg-mem`
- comptes de démonstration créés automatiquement
- pratique pour tester localement sans serveur PostgreSQL

Comptes démo :

- `admin@aria.local` / `demo-admin`
- `manager@aria.local` / `demo-manager`
- `assistant@aria.local` / `demo-assistant`

### `APP_MODE=connected`

- connexion à un vrai PostgreSQL via `DATABASE_URL`
- aucune donnée démo injectée
- bootstrap initial via l’écran `Bootstrap` si aucun utilisateur n’existe

## Démarrage local

### Mode démo

```bash
npm install
npm start
```

Application disponible sur `http://localhost:3000`.

### Mode connecté

```bash
cp .env.example .env
# ajuster DATABASE_URL et SESSION_SECRET
npm install
npm start
```

Le schéma est appliqué automatiquement au démarrage.

## Tests

```bash
npm test
```

Les tests couvrent :

- endpoint santé public
- login + session
- protection CSRF sur routes mutantes

## Structure

- `server.js` : bootstrap runtime
- `src/app.js` : composition Express
- `src/db/schema.js` : schéma SQL
- `src/db/seed.js` : seed mode démo
- `src/routes/` : auth et API
- `src/services/repository.js` : logique métier et agrégation dashboard
- `public/` : interface utilisateur
- `test/api.test.js` : tests API

## Backlog V3

Le plan d’implémentation concret pour faire évoluer cette base vers la proposition V3 est documenté ici :

- [docs/v3-implementation-backlog.md](/Users/akerahimnewtimiage/label%20manager/docs/v3-implementation-backlog.md)

## Déploiement VPS Hostinger

### 1. Préparer le serveur

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx git curl postgresql postgresql-contrib
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

### 2. Créer la base PostgreSQL

```bash
sudo -u postgres psql
CREATE USER aria_user WITH PASSWORD 'change_me';
CREATE DATABASE aria_label_manager OWNER aria_user;
\q
```

### 3. Copier l’application

```bash
sudo mkdir -p /var/www/aria-label-manager
sudo chown -R $USER:$USER /var/www/aria-label-manager
cd /var/www/aria-label-manager
git clone <votre-repo> .
npm install --production
cp .env.example .env
```

Éditer `.env` puis renseigner :

- `APP_MODE=connected`
- `DATABASE_URL`
- `SESSION_SECRET`

### 4. Démarrer avec PM2

```bash
cd /var/www/aria-label-manager
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

### 5. Configurer Nginx

Copier [deploy/nginx-aria.conf](/Users/akerahimnewtimiage/label%20manager/deploy/nginx-aria.conf) vers `/etc/nginx/sites-available/aria-label-manager` puis :

```bash
sudo cp deploy/nginx-aria.conf /etc/nginx/sites-available/aria-label-manager
sudo ln -s /etc/nginx/sites-available/aria-label-manager /etc/nginx/sites-enabled/aria-label-manager
sudo nginx -t
sudo systemctl reload nginx
```

### 6. Ajouter HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d votre-domaine.com -d www.votre-domaine.com
```

### 7. Bootstrap initial

- ouvrez l’application sur votre domaine
- si aucun utilisateur n’existe, utilisez l’onglet `Bootstrap`
- créez le compte `admin`

## Notes importantes

- `audit_logs` est append-only côté application : aucune route de modification/suppression n’est exposée.
- pour un niveau réglementaire plus élevé, verrouiller aussi la table côté PostgreSQL avec des privilèges SQL dédiés.
- les connecteurs externes SACEM/SCPP/OpenSign/Spotify/YouTube/Meta/TikTok ne sont pas encore branchés.
- cette base est pensée comme la phase 1 du produit : sécurité, crédibilité, modèle métier et opérabilité.
