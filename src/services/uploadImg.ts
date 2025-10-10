import { API_PATH } from '@/constants/paths';
import { fetchWithAuth } from '@/lib/fetch-with-auth';

type UploadResponse = { url: string };

export async function uploadImg(img: File) {
  const formData = new FormData();
  formData.append('file', img);

  const res = await fetch(API_PATH.uploadPhoto, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${localStorage.getItem('auth-token') || ''}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || 'Помилка збереження фотографії');
  }

  const { url } = (await res.json()) as UploadResponse;
  return url;
}

export type CountResponse = { count: number };

export async function countImg(): Promise<number> {
  const res = await fetchWithAuth<CountResponse>(API_PATH.uploadPhoto, {
    method: 'GET',
  });

  return res.count;
}

export type CleanCacheResponse = { message: string; deletedCount?: number };

export async function cleanCachImg(): Promise<CleanCacheResponse> {
  const res = await fetchWithAuth<CleanCacheResponse>(API_PATH.uploadPhoto, {
    method: 'DELETE',
  });

  return res;
}
