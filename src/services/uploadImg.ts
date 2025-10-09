import { API_PATH } from '@/constants/paths';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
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

  const { url } = await res.json();
  return url;
}
