import { API_PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';
import { handle401Retry } from '@/services/auth-utils';

export async function login(name: string, password: string) {
  const res = await fetch(API_PATH.login, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || 'Помилка авторизації');
  }

  const data = await res.json();

  if (!data.token) {
    throw new Error('Токен не отримано від сервера');
  }

  localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);

  return data.token;
}

export async function register(name: string, password: string) {
  if (name.length <= 3) {
    throw new Error("Ім'я має бути довшим");
  }
  if (password.length <= 3) {
    throw new Error('Пароль має бути довшим ');
  }

  const res = await fetch(API_PATH.register, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || 'Не вдадось створити користувача');
  }

  const data = await res.json();

  if (!data.token) {
    throw new Error('Токен не отримано від сервера');
  }

  localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);

  return data.token;
}

export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const res = await handle401Retry(url, options);

  return res;
}
