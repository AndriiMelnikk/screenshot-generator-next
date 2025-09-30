import { Adapter } from 'next-auth/adapters';
import { readDB, writeDB } from './jsonDb';
import { User } from 'next-auth';
import { UserCreateDTO } from '@/types/user';

export function JSONAdapter(): Adapter {
  return {
    async getUser(id) {
      const db = await readDB();
      return db.users?.find((u: any) => u.id === id) || null;
    },

    async getUserByEmail(name) {
      const db = await readDB();
      return db.users?.find((u: User) => u.name === name) || null;
    },

    async createUser(user: UserCreateDTO) {
      const db = await readDB();
      const newUser = { id: 1, ...user };
      db.users = db.users || [];
      db.users.push(newUser);
      await writeDB(db);
      return newUser;
    },

    async getSessionAndUser(sessionToken) {
      const db = await readDB();
      const session = db.sessions?.find((s: any) => s.sessionToken === sessionToken);
      if (!session) return null;
      const user = db.users?.find((u: any) => u.id === session.userId);
      return { session, user };
    },

    async createSession(session) {
      const db = await readDB();
      db.sessions = db.sessions || [];
      db.sessions.push(session);
      await writeDB(db);
      return session;
    },

    async deleteSession(sessionToken) {
      const db = await readDB();
      db.sessions = db.sessions?.filter((s: any) => s.sessionToken !== sessionToken);
      await writeDB(db);
    },
  };
}
