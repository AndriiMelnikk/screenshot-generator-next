import { API_PATH } from '@/constants/paths';
import { Profile } from '@/types/profile';
import { fetchWithAuth } from '../lib/fetch-with-auth';

export async function getProfiles({ page = 1, search = '' }: { page?: number; search?: string }) {
  try {
    const profiles = await fetchWithAuth<{ profiles: Profile[] }>(API_PATH.getProfiles, {
      method: 'GET',
      params: { page, search, collection: 'users.profiles' },
    });
    return profiles;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    throw new Error(message);
  }
}


