const app = require('./app');
const connectDB = require('./config/db');
const { env, validateEnv } = require('./config/env');

async function start() {
  validateEnv();
  await connectDB();

  app.listen(env.port, () => {
    console.log(`[BLUECORN] Server running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

start().catch((err) => {
  console.error('[BLUECORN] Failed to start server:', err);
  process.exit(1);
});
