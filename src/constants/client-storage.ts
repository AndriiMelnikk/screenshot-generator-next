export const STORAGE_KEYS = {
  TOKEN: 'auth-token',
  REFRESH_TOKEN: 'refresh-token',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export type STORAGE_VALUES = {
  [K in StorageKey]: string | null;
};


