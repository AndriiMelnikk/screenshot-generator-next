export interface Profile {
  id: string;
  name: string;
  lastname: string;
  img: string;
}

export type ProfileCreateWhithOutImgDTO = Omit<Profile, 'img'>;

export type ProfileCreateDTO = Omit<Profile, 'id' | 'img'> & {
  img: File | null;
};
