export const COLLECTIONS = {
  USERS: 'users',
  PROFILES: 'users.profiles',
} as const;

export type COLLECTIONS_TYPES = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];
