export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
    role: 'STUDENT' | 'ADMIN';
  };
}

export interface LoginRequest {
  email: string;
  password: string;
}