import { API_PATH } from '@/constants/paths';
import fileToBase64 from '@/lib/fileToBase64';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function uploadImg(img: any) {
  const base64 = await fileToBase64(img);

  const res_photo = await fetch(API_PATH.uploadPhoto, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ img: base64 }),
  });

  if (!res_photo.ok) {
    const data = await res_photo.json();
    throw new Error(data.message || 'Помилка збереження фотографії');
  }

  const { url } = await res_photo.json();

  return url;
}
