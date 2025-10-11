export interface LoginFormData {
  username: string;
  password: string;
}

export interface LoginResponse {
  username: string;
  token: string;
}

export interface RegisterFormData {
  username: string;
  password: string;
  confirmPassword: string;
  birthdate: Date | null;
}
