const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const TOKEN_KEY = 'proyecto_comm_token';

type RequestOptions = RequestInit & {
  auth?: boolean;
};

export const sessionStorage = {
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clearToken: () => localStorage.removeItem(TOKEN_KEY),
};

export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const { auth = true, headers, ...rest } = options;
  const token = sessionStorage.getToken();

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || 'Error de comunicacion con el servidor');
  }

  return payload?.data as T;
};
