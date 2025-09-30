export const STORAGE_KEYS = {
  TOKEN: 'auth-token',
  REFRESH_TOKEN: 'refresh-token',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export type STORAGE_VALUES = {
  [K in StorageKey]: string | null;
};

export const JWT_SECRET = '35n34jklkr1kbh54jl5h4hkjlherl1435h1';
export const REFRESH_SECRET = '123lk45b134kjrnljk231jl45jbh54khj1';
