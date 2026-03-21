const { createDatabase } = require("./src/db");
const { createApp } = require("./src/app");
const config = require("./src/config");

async function start() {
  const db = await createDatabase(config);
  const app = createApp(db, config);

  const server = app.listen(config.port, () => {
    console.log(`ARIA Label Manager listening on port ${config.port} (${config.appMode})`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await db.close();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((error) => {
  console.error("Failed to start ARIA Label Manager", error);
  process.exit(1);
});
