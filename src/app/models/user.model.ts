export interface User {
  _id?: string;
  username: string;
  email: string;
  password?: string;
  createdAt?: Date;
}

export interface AuthResponse {
  user: User;
  token?: string;
  message?: string;
}