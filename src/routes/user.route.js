import { UserService } from '../services/user.service.js';
import { createUserSchema } from '../schemas/user.schema.js';
import { requireApiKey } from '../hooks/auth.hook.js';


export async function userRoutes(app) {
  const service = new UserService(app.db);

  app.post('/', { schema: createUserSchema, preHandler: requireApiKey }, async (req, reply) => {
    const [user] = await service.createUser(req.body);
    reply.code(201).send(user);
  });

  app.get('/', async () => {
    return service.getUsers();
  });

  app.get('/:id', async (req) => {
    const [user] = await service.getUserById(Number(req.params.id));
    return user;
  });

  app.put('/:id', async (req) => {
    const [user] = await service.updateUser(
      Number(req.params.id),
      req.body
    );
    return user;
  });

  app.delete('/:id', async (req, reply) => {
    await service.deleteUser(Number(req.params.id));
    reply.code(204).send();
  });
}
