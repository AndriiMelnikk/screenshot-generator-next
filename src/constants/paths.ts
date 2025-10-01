import { log } from 'console';

export const PATH = {
  home: '/',
  login: '/login',
  profiles: '/profiles',
  notFound: '/errors/not-found',
  error: '/errors/error-page',
};

export const API_PATH_PREFIX = '/api';
export const API_PATH_PUBLIC_PREFIX = API_PATH_PREFIX + '/auth';
export const API_PATH_PROTECTED_PREFIX = API_PATH_PREFIX + '/protected';

const PUBLIC_API_PATH = {
  login: API_PATH_PUBLIC_PREFIX + '/login',
  refresh: API_PATH_PUBLIC_PREFIX + '/refresh',
  register: API_PATH_PUBLIC_PREFIX + '/register',
};

const PROTECTED_API_PATH = {
  me: API_PATH_PROTECTED_PREFIX + '/me',
  users: API_PATH_PROTECTED_PREFIX + '/users',
  saveAvatar: API_PATH_PROTECTED_PREFIX + '/save-avatar',
  createProfile: API_PATH_PROTECTED_PREFIX + '/create-profile',
  getProfiles: API_PATH_PROTECTED_PREFIX + '/get-profiles',
};

export const API_PATH = {
  ...PROTECTED_API_PATH,
  ...PUBLIC_API_PATH,
};
