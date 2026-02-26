/* ──────────────────────────────────────────────────────────────
   store/authStore.ts – Authentication state (Zustand)
   ────────────────────────────────────────────────────────────── */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "@/lib/axios";
import type { AuthResponse, RegisterResponse } from "@/types/api";

interface AuthUser {
  id: number;
  email: string;
  role: string;
}

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setAuth: (data: AuthResponse) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        const { data } = await api.post<AuthResponse>("/auth/login", {
          email,
          password,
        });
        set({
          token: data.access_token,
          refreshToken: data.refresh_token,
          user: {
            id: data.user_id,
            email,
            role: data.role,
          },
          isAuthenticated: true,
        });
      },

      register: async (email: string, password: string) => {
        await api.post<RegisterResponse>("/auth/register", {
          email,
          password,
        });
      },

      logout: () => {
        set({
          token: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
        });
      },

      setAuth: (data: AuthResponse) => {
        set({
          token: data.access_token,
          refreshToken: data.refresh_token,
          user: {
            id: data.user_id,
            email: "",
            role: data.role,
          },
          isAuthenticated: true,
        });
      },
    }),
    {
      name: "sr-auth",
    }
  )
);
