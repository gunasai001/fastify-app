import fp from 'fastify-plugin';
import { healthRoutes } from '../routes/health.route.js';

export default fp(async (app) => {
  app.register(healthRoutes);
});
