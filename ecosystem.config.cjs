module.exports = {
  apps: [
    {
      name: "aria-label-manager",
      script: "./server.js",
      cwd: "/var/www/aria-label-manager",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        APP_MODE: "connected",
        DATABASE_URL: "postgresql://aria_user:change_me@127.0.0.1:5432/aria_label_manager",
        SESSION_SECRET: "change-me-long-random-secret"
      }
    }
  ]
};
