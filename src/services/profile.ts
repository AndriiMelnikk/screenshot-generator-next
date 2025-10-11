import { API_PATH } from '@/constants/paths';
import {
  Profile,
  ProfileCreateDTO,
  ProfileCreateWhithOutImgDTO,
  ProfileDeleteDTO,
  ProfilePutDTO,
} from '@/types/profile';
import { fetchWithAuth } from '../lib/fetch-with-auth';

export async function createProfile({ name, lastname, img }: ProfileCreateDTO) {
  if (!name || !lastname) {
    throw new Error("Ім'я та прізвище мають бути заповнені");
  }

  const formData = new FormData();
  formData.append('name', name);
  formData.append('lastname', lastname);

  if (img) {
    formData.append('img', img);
  }

  try {
    const res = await fetchWithAuth(API_PATH.profile, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('auth-token') || ''}`,
      },
      body: formData,
    });

    // Явно вказуємо тип
    const response = res as Response;

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.message || 'Помилка створення профілю');
    }

    return await response.json();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }
}

export async function putProfile({ name, lastname, img, id, old_img = '' }: ProfilePutDTO) {
  if (!name || !lastname) {
    throw new Error("Ім'я та прізвище маюти бути заповнені");
  }

  const formData = new FormData();
  formData.append('name', name);
  formData.append('lastname', lastname);
  formData.append('id', id);
  formData.append('old_img', old_img);

  if (img) {
    formData.append('img', img);
  }

  try {
    await fetchWithAuth(API_PATH.profile, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('auth-token') || ''}`,
      },
      body: formData,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }

  return { message: 'Профіль оновлено' };
}

export async function getProfiles({ page = 1, search = '1' }: { page?: number; search?: string }) {
  try {
    const profiles = await fetchWithAuth<{ profiles: Profile[] }>(API_PATH.profile, {
      method: 'GET',
      params: { page, search, collection: 'users.profiles' },
    });
    return profiles;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }
}

export async function deleteProfile({ id, old_img }: ProfileDeleteDTO) {
  const data = {
    id,
    img: old_img,
  };

  try {
    await fetchWithAuth<ProfileCreateWhithOutImgDTO>(API_PATH.profile, {
      method: 'DELETE',
      body: JSON.stringify(data),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }

  return { message: 'Профіль видалено' };
}
