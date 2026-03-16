import { User } from '../../types';
import { request, sessionStorage } from '../core/http';

type AuthResponse = {
  user: User;
  token: string;
};

export const hasSession = (): boolean => Boolean(sessionStorage.getToken());

export const clearSession = () => {
  sessionStorage.clearToken();
};

export const login = async (email: string, password: string): Promise<User> => {
  const data = await request<AuthResponse>('/auth/login', {
    method: 'POST',
    auth: false,
    body: JSON.stringify({ email, password }),
  });

  sessionStorage.setToken(data.token);
  return data.user;
};

export const register = async (name: string, email: string, password: string): Promise<User> => {
  const data = await request<AuthResponse>('/auth/register', {
    method: 'POST',
    auth: false,
    body: JSON.stringify({ name, email, password }),
  });

  sessionStorage.setToken(data.token);
  return data.user;
};

export const logout = () => {
  clearSession();
};
