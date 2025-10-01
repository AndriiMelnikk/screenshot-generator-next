import { API_PATH } from '@/constants/paths';
import { ProfileCreateDTO, ProfileCreateWhithOutImgDTO } from '@/types/profile';
import { fetchWithAuth } from './fetch-with-auth';

export async function createProfile({ name, lastname, img }: ProfileCreateDTO) {
  let user_id = '';

  if (!name || !lastname) {
    throw new Error("Ім'я та прізвище маюти бути заповнені");
  }

  try {
    const res_crete_profile = await fetchWithAuth<ProfileCreateWhithOutImgDTO>(
      API_PATH.createProfile,
      {
        method: 'POST',
        body: JSON.stringify({ name, lastname }),
      }
    );

    user_id = res_crete_profile.id;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }

  return { message: 'Профіль створено' };
}
