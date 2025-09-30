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

export const API_PATH = {
  me: API_PATH_PROTECTED_PREFIX + '/me',
  users: API_PATH_PROTECTED_PREFIX + '/users',
  profiles: API_PATH_PROTECTED_PREFIX + '/profiles',
  login: API_PATH_PUBLIC_PREFIX + '/login',
  refresh: API_PATH_PUBLIC_PREFIX + '/refresh',
};
