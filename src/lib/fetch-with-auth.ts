import { API_PATH, PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';

interface FetchWithAuthOptions extends RequestInit {
  params?: Record<string, string | number | boolean>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetchWithAuth<T = any>(
  url: string,
  options: FetchWithAuthOptions = {}
): Promise<T> {
  let token = localStorage.getItem(STORAGE_KEYS.TOKEN);

  if (options.params) {
    const urlObj = new URL(url, window.location.origin);
    Object.entries(options.params).forEach(([key, value]) => {
      urlObj.searchParams.append(key, value.toString());
    });
    url = urlObj.toString();
  }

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
