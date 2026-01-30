import { users } from '../db/schema.js';
import { eq } from 'drizzle-orm';

export class UserService {
  constructor(db) {
    this.db = db;
  }

  createUser(data) {
    return this.db.insert(users).values(data).returning();
  }

  getUsers() {
    return this.db.select().from(users);
  }

  getUserById(id) {
    return this.db.select().from(users).where(eq(users.id, id));
  }

  updateUser(id, data) {
    return this.db
      .update(users)
      .set(data)
      .where(eq(users.id, id))
      .returning();
  }

  deleteUser(id) {
    return this.db.delete(users).where(eq(users.id, id));
  }
}
