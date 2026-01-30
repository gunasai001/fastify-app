import Fastify from 'fastify';
import healthPlugin from './plugins/health.js';
import dbPlugin from './plugins/db.js';
import { userRoutes } from './routes/user.route.js';

export function buildApp() {
  const app = Fastify({ logger: true });

  app.register(dbPlugin);
  app.register(healthPlugin);
  app.register(userRoutes, { prefix: '/api/users' });

  return app;
}
