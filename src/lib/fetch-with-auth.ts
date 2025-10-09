import { API_PATH, PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';

interface FetchWithAuthOptions extends RequestInit {
  params?: Record<string, string | number | boolean>;
}

export async function fetchWithAuth<T = any>(
  url: string,
  options: FetchWithAuthOptions = {}
): Promise<T> {
  let token = localStorage.getItem(STORAGE_KEYS.TOKEN);

  // додаємо параметри до URL
  if (options.params) {
    const urlObj = new URL(url, window.location.origin);
    Object.entries(options.params).forEach(([key, value]) => {
      urlObj.searchParams.append(key, value.toString());
    });
    url = urlObj.toString();
  }

  const makeRequest = async (tokenToUse: string | null) => {
    // створюємо копію headers у вигляді звичайного об’єкта
    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
      ...(tokenToUse ? { Authorization: `Bearer ${tokenToUse}` } : {}),
    };

    // якщо це не FormData — додаємо Content-Type
    const isFormData = options.body instanceof FormData;
    if (!isFormData && options.body && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }

    return fetch(url, {
      ...options,
      headers,
    });
  };

  let res = await makeRequest(token);

  // якщо сервер повернув новий токен
  const newAccessToken = res.headers.get('x-access-token');
  if (newAccessToken && newAccessToken !== token) {
    localStorage.setItem(STORAGE_KEYS.TOKEN, newAccessToken);
    token = newAccessToken;
  }

  // якщо токен прострочений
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
      // не JSON
    }
    throw new Error(errorMsg);
  }

  const contentType = res.headers.get('content-type');
  if (contentType?.includes('application/json')) {
    return res.json() as Promise<T>;
  }

  return res.text() as unknown as T;
}
