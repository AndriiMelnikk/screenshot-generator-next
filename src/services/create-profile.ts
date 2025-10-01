import { API_PATH } from '@/constants/paths';
import { ProfileCreateDTO, ProfileCreateWhithOutImgDTO, ProfilePutDTO } from '@/types/profile';
import { fetchWithAuth } from '../lib/fetch-with-auth';
import fileToBase64 from '@/lib/fileToBase64';

export async function createProfile({ name, lastname, img }: ProfileCreateDTO) {
  if (!name || !lastname) {
    throw new Error("Ім'я та прізвище маюти бути заповнені");
  }

  const base64 = await fileToBase64(img);

  try {
    await fetchWithAuth<ProfileCreateWhithOutImgDTO>(API_PATH.createProfile, {
      method: 'POST',
      body: JSON.stringify({ name, lastname, img: base64 }),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }

  return { message: 'Профіль створено' };
}

export async function putProfile({ name, lastname, img, id, old_img }: ProfilePutDTO) {
  if (!name || !lastname) {
    throw new Error("Ім'я та прізвище маюти бути заповнені");
  }

  const base64 = await fileToBase64(img);

  const data = {
    id,
    ...(name && { name }),
    ...(lastname && { lastname }),
    ...(old_img && { old_img }),
    ...(img && { img: base64 }),
  };

  try {
    await fetchWithAuth<ProfileCreateWhithOutImgDTO>(API_PATH.createProfile, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }

  return { message: 'Профіль створено' };
}
