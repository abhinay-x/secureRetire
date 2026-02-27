/* ──────────────────────────────────────────────────────────────
   store/authStore.ts – Authentication state with User Mode
   ────────────────────────────────────────────────────────────── */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "@/lib/axios";
import type { AuthResponse, RegisterResponse } from "@/types/api";

export type UserMode = "BEGINNER" | "INTERMEDIATE" | "PROFESSIONAL";

interface AuthUser {
  id: number;
  email: string;
  role: string;
  name?: string;
  mode?: UserMode;
}

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  hasCompletedQuiz: boolean;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  setAuth: (data: AuthResponse, email?: string) => void;
  setUserMode: (mode: UserMode) => void;
  completeQuiz: () => void;
  setDemoAuth: (name: string, email: string, mode: UserMode) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,
      hasCompletedQuiz: false,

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

      register: async (email: string, password: string, name: string) => {
        await api.post<RegisterResponse>("/auth/register", {
          email,
          password,
          name,
        });
      },

      logout: () => {
        set({
          token: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
          hasCompletedQuiz: false,
        });
      },

      setAuth: (data: AuthResponse, email?: string) => {
        set({
          token: data.access_token,
          refreshToken: data.refresh_token,
          user: {
            id: data.user_id,
            email: email || "",
            role: data.role,
          },
          isAuthenticated: true,
        });
      },

      setUserMode: (mode: UserMode) => {
        set((state) => ({
          user: state.user ? { ...state.user, mode } : null,
        }));
      },

      completeQuiz: () => {
        set({ hasCompletedQuiz: true });
      },

      setDemoAuth: (name: string, email: string, mode: UserMode) => {
        set({
          token: "demo-token",
          refreshToken: "demo-refresh",
          user: {
            id: 1,
            email,
            role: "user",
            name,
            mode,
          },
          isAuthenticated: true,
          hasCompletedQuiz: true,
        });
      },
    }),
    {
      name: "sr-auth",
    }
  )
);
