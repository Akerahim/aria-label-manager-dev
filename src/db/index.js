const { Pool: NodePgPool } = require("pg");
const { newDb } = require("pg-mem");
const { schemaSql } = require("./schema");
const { seedApp } = require("./seed");

async function createDatabase(config) {
  let pool;

  if (config.appMode === "connected") {
    if (!config.databaseUrl) {
      throw new Error("DATABASE_URL is required when APP_MODE=connected");
    }

    pool = new NodePgPool({
      connectionString: config.databaseUrl,
      ssl: config.isProduction ? { rejectUnauthorized: false } : false
    });
  } else {
    const memDb = newDb({ autoCreateForeignKeyIndices: true });
    memDb.public.registerFunction({
      name: "version",
      implementation: () => "pg-mem"
    });
    const { Pool } = memDb.adapters.createPg();
    pool = new Pool();
  }

  await pool.query(schemaSql);
  await seedApp(pool, config.appMode);

  return {
    pool,
    mode: config.appMode,
    async query(text, params = []) {
      return pool.query(text, params);
    },
    async close() {
      await pool.end();
    }
  };
}

module.exports = {
  createDatabase
};
