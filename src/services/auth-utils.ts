import { API_PATH, PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';

export async function handle401Retry(url: string, options: RequestInit = {}) {
  let token = localStorage.getItem(STORAGE_KEYS.TOKEN);

  let res = await fetch(url, {
    ...options,
    headers: { ...(options.headers || {}), Authorization: `Bearer ${token}` },
  });

  const newAccessToken = res.headers.get('x-access-token');

  if (newAccessToken && newAccessToken !== token) {
    localStorage.setItem(STORAGE_KEYS.TOKEN, newAccessToken);
  }

  if (res.status === 401) {
    const refreshRes = await fetch(API_PATH.refresh, { method: 'POST' });

    if (!refreshRes.ok) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      window.location.href = PATH.login;
      return;
    }

    const refreshData = await refreshRes.json();
    token = refreshData.token;
    if (!token) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      window.location.href = PATH.login;
      return;
    }
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);

    res = await fetch(url, {
      ...options,
      headers: { ...(options.headers || {}), Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      window.location.href = PATH.login;
      return;
    }
  }

  return res;
}
