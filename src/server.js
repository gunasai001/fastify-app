import './config/env.js';
import { env } from './config/env.js';
import { buildApp } from './app.js';

async function start() {
  const app = buildApp();

  const closeApp = async (signal) => {
    app.log.info({ signal }, 'Shutting down gracefully...');
    try {
      await app.close(); // stops accepting new connections
      process.exit(0);
    } catch (err) {
      app.log.error(err, 'Error during shutdown');
      process.exit(1);
    }
  };

  // OS signals
  process.on('SIGINT', closeApp);   // Ctrl + C
  process.on('SIGTERM', closeApp);  // Docker / K8s / PM2

  try {
    await app.listen({ port: env.port, host: '0.0.0.0' });
    app.log.info(`Server running on port ${env.port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
