import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProfile, loginRequest, registerRequest } from '../api/auth';

interface AuthState {
  token: string | null;
  role: string | null;
  email: string | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  bootstrap: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      role: null,
      email: null,
      loading: false,
      error: null,
      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const response = await loginRequest(email, password);
          set({ token: response.token, role: response.role ?? 'customer', email, loading: false });
          return true;
        } catch (error: any) {
          set({ error: error?.response?.data?.message ?? 'Ошибка входа', loading: false });
          return false;
        }
      },
      register: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const response = await registerRequest(email, password);
          set({ token: response.token, role: 'customer', email, loading: false });
          return true;
        } catch (error: any) {
          set({ error: error?.response?.data?.message ?? 'Ошибка регистрации', loading: false });
          return false;
        }
      },
      logout: () => set({ token: null, role: null, email: null }),
      bootstrap: async () => {
        if (!get().token) return;
        try {
          const profile = await getProfile();
          set({ role: profile.role ?? 'customer', email: profile.email });
        } catch {
          set({ token: null, role: null, email: null });
        }
      }
    }),
    {
      name: 'putintravel-auth'
    }
  )
);

