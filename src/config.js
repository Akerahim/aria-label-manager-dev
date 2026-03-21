const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ quiet: true });

const APP_MODE = process.env.APP_MODE || "demo";
const NODE_ENV = process.env.NODE_ENV || "development";

module.exports = {
  appMode: APP_MODE,
  nodeEnv: NODE_ENV,
  isProduction: NODE_ENV === "production",
  port: Number(process.env.PORT || 3000),
  databaseUrl: process.env.DATABASE_URL || "",
  sessionSecret: process.env.SESSION_SECRET || "aria-demo-session-secret",
  cookieSecure: NODE_ENV === "production",
  projectRoot: path.resolve(__dirname, ".."),
  adminBootstrapEmail: process.env.ADMIN_EMAIL || "",
  adminBootstrapPassword: process.env.ADMIN_PASSWORD || "",
  adminBootstrapName: process.env.ADMIN_NAME || "ARIA Admin"
};
