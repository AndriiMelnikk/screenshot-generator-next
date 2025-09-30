export const COLLECTIONS = {
  USERS: 'users',
  PROFILES: 'profiles',
} as const;

export type COLLECTIONS_TYPES = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];
