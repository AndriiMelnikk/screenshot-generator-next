import { API_PATH } from '@/constants/paths';

export async function saveAvarat(dataUrl: any) {
  const res_save_avatar = await fetch(API_PATH.saveAvatar, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: dataUrl }),
  });

  if (!res_save_avatar.ok) {
    const data = await res_save_avatar.json();
    throw new Error(data.message || 'Помилка збереження фотографії');
  }

  return '';
}
