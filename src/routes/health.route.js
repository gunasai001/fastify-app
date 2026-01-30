import { healthSchema } from '../schemas/health.schema.js';

export async function healthRoutes(app) {
  app.get('/health', {
    schema: healthSchema
  }, async () => {
    return { status: 'ok' };
  });
}
