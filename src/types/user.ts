export interface User {
  id: string;
  name: string;
  lastname: string;
  password: string;
}

export type UserCreateDTO = Omit<User, 'id'>;

// export type UserUpdateDTO = Partial<UserCreateDTO>;

// export interface UserLoginDTO {
//   name: string;
//   password: string;
// }

// export interface UserResponseDTO {
//   id: string;
//   name: string;
//   lastname: string;
// }

// export function toUserResponseDTO(user: User): UserResponseDTO {
//   return {
//     id: user.id,
//     name: user.name,
//     lastname: user.lastname,
//   };
// }
