import { api } from './client';

export const registerRequest = async (email: string, password: string) => {
  const { data } = await api.post('/auth/register', { email, password });
  return data as { token: string };
};

export const loginRequest = async (email: string, password: string) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data as { token: string, role: string };
};

export const getProfile = async () => {
  const { data } = await api.get('/auth/me');
  return data as { userId: string, email: string, role: string };
};

