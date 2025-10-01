import { API_PATH, PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';

export async function fetchWithAuth<T = any>(url: string, options: RequestInit = {}): Promise<T> {
  let token = localStorage.getItem(STORAGE_KEYS.TOKEN);

  const makeRequest = async (tokenToUse: string | null) => {
    const headers: HeadersInit = {
      ...(options.headers || {}),
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(tokenToUse ? { Authorization: `Bearer ${tokenToUse}` } : {}),
    };

    return fetch(url, { ...options, headers });
  };

  let res = await makeRequest(token);

  const newAccessToken = res.headers.get('x-access-token');
  if (newAccessToken && newAccessToken !== token) {
    localStorage.setItem(STORAGE_KEYS.TOKEN, newAccessToken);
    token = newAccessToken;
  }

  if (res.status === 401) {
    const refreshRes = await fetch(API_PATH.refresh, { method: 'POST' });

    if (!refreshRes.ok) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      window.location.href = PATH.login;
      throw new Error('Unauthorized');
    }

    const refreshData = await refreshRes.json();
    token = refreshData.token;
    if (!token) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      window.location.href = PATH.login;
      throw new Error('Unauthorized');
    }

    localStorage.setItem(STORAGE_KEYS.TOKEN, token);

    res = await makeRequest(token);
    if (!res.ok) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      window.location.href = PATH.login;
      throw new Error('Unauthorized');
    }
  }

  if (!res.ok) {
    let errorMsg = `Request failed with status ${res.status}`;

    try {
      const errorJson = await res.json();
      errorMsg = errorJson.error || errorJson.message || errorMsg;
    } catch {
      // ігноруємо, якщо не JSON
    }

    throw new Error(errorMsg);
  }

  const contentType = res.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return res.json() as Promise<T>;
  }

  return res.text() as unknown as T;
}
