import fp from 'fastify-plugin';
import { db, pool } from '../db/index.js';

export default fp(async (app) => {
  app.decorate('db', db);

  app.addHook('onClose', async () => {
    await pool.end();
  });
});
