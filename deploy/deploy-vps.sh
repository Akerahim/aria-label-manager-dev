#!/usr/bin/env bash
# =============================================================
#  ARIA Label Manager — Script de déploiement VPS
#  Usage : bash deploy-vps.sh [votre-domaine.com]
#  Prérequis VPS : Ubuntu 22.04+, accès root/sudo
# =============================================================
set -euo pipefail

DOMAIN="${1:-aria.votre-domaine.com}"
APP_DIR="/var/www/aria-label-manager"
APP_USER="aria"
DB_NAME="aria_label_manager"
DB_USER="aria_user"
REPO="https://github.com/Akerahim/aria-label-manager.git"
NODE_VERSION="20"

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║   ARIA Label Manager — Déploiement VPS       ║"
echo "║   Domaine : $DOMAIN"
echo "╚══════════════════════════════════════════════╝"
echo ""

# ── 1. Mise à jour système ────────────────────────────────────
echo "→ Mise à jour des paquets..."
apt-get update -qq && apt-get upgrade -y -qq

# ── 2. Dépendances système ────────────────────────────────────
echo "→ Installation des dépendances..."
apt-get install -y -qq curl git nginx postgresql postgresql-contrib ufw certbot python3-certbot-nginx

# ── 3. Node.js via nvm (ou NodeSource) ───────────────────────
echo "→ Installation de Node.js $NODE_VERSION..."
if ! command -v node &>/dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_${NODE_VERSION}.x | bash -
  apt-get install -y nodejs
fi
echo "   Node : $(node -v) | npm : $(npm -v)"

# ── 4. PM2 ───────────────────────────────────────────────────
echo "→ Installation de PM2..."
npm install -g pm2 --quiet

# ── 5. Utilisateur applicatif ────────────────────────────────
echo "→ Création de l'utilisateur $APP_USER..."
id -u $APP_USER &>/dev/null || useradd -m -s /bin/bash $APP_USER

# ── 6. PostgreSQL ─────────────────────────────────────────────
echo "→ Configuration PostgreSQL..."
DB_PASS=$(openssl rand -hex 20)
sudo -u postgres psql -c "CREATE USER $DB_USER WITH PASSWORD '$DB_PASS';" 2>/dev/null || true
sudo -u postgres psql -c "CREATE DATABASE $DB_NAME OWNER $DB_USER;" 2>/dev/null || true
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;" 2>/dev/null || true
echo "   DB créée : $DB_NAME (user=$DB_USER)"

# ── 7. Cloner / mettre à jour le repo ────────────────────────
echo "→ Déploiement du code depuis GitHub..."
if [ -d "$APP_DIR/.git" ]; then
  echo "   Mise à jour du repo existant..."
  git -C "$APP_DIR" fetch origin main
  git -C "$APP_DIR" reset --hard origin/main
else
  echo "   Clonage initial..."
  git clone "$REPO" "$APP_DIR"
fi
chown -R $APP_USER:$APP_USER "$APP_DIR"

# ── 8. Variables d'environnement ─────────────────────────────
SESSION_SECRET=$(openssl rand -hex 40)
ENV_FILE="$APP_DIR/.env"

echo "→ Création du fichier .env..."
cat > "$ENV_FILE" <<ENVEOF
PORT=3000
NODE_ENV=production
APP_MODE=connected
DATABASE_URL=postgresql://${DB_USER}:${DB_PASS}@127.0.0.1:5432/${DB_NAME}
SESSION_SECRET=${SESSION_SECRET}
ENVEOF
chmod 600 "$ENV_FILE"
chown $APP_USER:$APP_USER "$ENV_FILE"
echo "   .env créé avec secrets générés automatiquement."

# ── 9. Dépendances npm ───────────────────────────────────────
echo "→ Installation des dépendances npm..."
cd "$APP_DIR"
sudo -u $APP_USER npm install --production --quiet

# ── 10. PM2 ──────────────────────────────────────────────────
echo "→ Configuration PM2..."
cat > "$APP_DIR/ecosystem.config.cjs" <<PMEOF
module.exports = {
  apps: [{
    name: "aria-label-manager",
    script: "./server.js",
    cwd: "$APP_DIR",
    instances: 1,
    exec_mode: "fork",
    env_file: "$ENV_FILE",
    restart_delay: 3000,
    max_restarts: 10,
    log_date_format: "YYYY-MM-DD HH:mm:ss"
  }]
};
PMEOF

sudo -u $APP_USER pm2 delete aria-label-manager 2>/dev/null || true
sudo -u $APP_USER pm2 start "$APP_DIR/ecosystem.config.cjs"
sudo -u $APP_USER pm2 save
pm2 startup systemd -u $APP_USER --hp /home/$APP_USER | tail -1 | bash || true

echo "   PM2 démarré."

# ── 11. Nginx ────────────────────────────────────────────────
echo "→ Configuration Nginx..."
cat > "/etc/nginx/sites-available/aria-label-manager" <<NGEOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    client_max_body_size 10M;

    # Logs
    access_log /var/log/nginx/aria-access.log;
    error_log  /var/log/nginx/aria-error.log;

    # Headers de sécurité
    add_header X-Frame-Options SAMEORIGIN;
    add_header X-Content-Type-Options nosniff;
    add_header Referrer-Policy strict-origin-when-cross-origin;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_connect_timeout 30s;
        proxy_read_timeout 60s;
    }
}
NGEOF

ln -sf /etc/nginx/sites-available/aria-label-manager /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
echo "   Nginx configuré pour $DOMAIN."

# ── 12. SSL avec Certbot ─────────────────────────────────────
echo "→ Certificat SSL Let's Encrypt..."
certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos -m "admin@${DOMAIN}" || {
  echo "   ⚠  Certbot a échoué (DNS pas encore propagé ?). Lance manuellement :"
  echo "      certbot --nginx -d $DOMAIN"
}

# ── 13. Firewall ─────────────────────────────────────────────
echo "→ Configuration UFW..."
ufw --force enable
ufw allow ssh
ufw allow 'Nginx Full'
ufw status

# ── 14. Récapitulatif ─────────────────────────────────────────
echo ""
echo "╔══════════════════════════════════════════════════════════╗"
echo "║   ✓ Déploiement terminé !                               ║"
echo "╠══════════════════════════════════════════════════════════╣"
echo "║  App     : http://$DOMAIN"
echo "║  Dossier : $APP_DIR"
echo "║  DB      : $DB_NAME (user=$DB_USER)"
echo "║  .env    : $ENV_FILE"
echo "╠══════════════════════════════════════════════════════════╣"
echo "║  ÉTAPES SUIVANTES :                                      ║"
echo "║  1. Pointer le DNS de $DOMAIN vers cet IP               ║"
echo "║  2. Ouvrir https://$DOMAIN → cliquer Bootstrap Admin    ║"
echo "║  3. Créer ton compte admin                               ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

# Afficher les secrets générés pour sauvegarde
echo "⚠  SAUVEGARDE CES SECRETS (une seule affichage) :"
echo "   DB_PASS     = $DB_PASS"
echo "   SESSION_SECRET = $SESSION_SECRET"
echo ""
