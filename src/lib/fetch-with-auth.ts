import { API_PATH, PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/client-storage';

interface FetchWithAuthOptions extends RequestInit {
  params?: Record<string, string | number | boolean>;
}

export async function fetchWithAuth<T = unknown>(
  url: string,
  options: FetchWithAuthOptions = {}
): Promise<T> {
  let token: string | null = null;
  if (typeof window !== 'undefined') {
    token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  }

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
      ...(
        options.body && !(options.body instanceof FormData)
          ? { 'Content-Type': 'application/json' }
          : {}
      ),
      ...(tokenToUse ? { Authorization: `Bearer ${tokenToUse}` } : {}),
    };

    const body =
      options.body && !(options.body instanceof FormData)
        ? JSON.stringify(options.body)
        : options.body;

    return fetch(url, { ...options, headers, body });
  };

  let res = await makeRequest(token);

  const newAccessToken = res.headers.get('x-access-token');
  if (newAccessToken && newAccessToken !== token && typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.TOKEN, newAccessToken);
    token = newAccessToken;
  }

  if (res.status === 401) {
    const refreshRes = await fetch(API_PATH.refresh, { method: 'POST' });

    if (!refreshRes.ok) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        window.location.href = PATH.login;
      }
      throw new Error('Unauthorized');
    }

    const refreshData = await refreshRes.json();
    token = refreshData.token;
    if (!token) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        window.location.href = PATH.login;
      }
      throw new Error('Unauthorized');
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    }

    res = await makeRequest(token);
  }

  if (!res.ok) {
    let errorMsg = `Request failed with status ${res.status}`;
    try {
      const errorJson = await res.json();
      errorMsg = errorJson.error || errorJson.message || errorMsg;
    } catch {
    }
    throw new Error(errorMsg);
  }

  const contentType = res.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return res.json() as Promise<T>;
  }

  return res.text() as unknown as T;
}
