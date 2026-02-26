/* ──────────────────────────────────────────────────────────────
   store/userStore.ts – User profile state (Zustand)
   ────────────────────────────────────────────────────────────── */

import { create } from "zustand";
import api from "@/lib/axios";
import type { UserProfile, ProfileUpdateRequest } from "@/types/api";

interface UserState {
  profile: UserProfile | null;
  loading: boolean;

  fetchProfile: () => Promise<void>;
  updateProfile: (data: ProfileUpdateRequest) => Promise<void>;
  clearProfile: () => void;
}

export const useUserStore = create<UserState>()((set) => ({
  profile: null,
  loading: false,

  fetchProfile: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get<{ profile: UserProfile }>("/user/profile");
      set({ profile: data.profile, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  updateProfile: async (profileData: ProfileUpdateRequest) => {
    set({ loading: true });
    try {
      const { data } = await api.post<{ profile: UserProfile }>(
        "/user/profile",
        profileData
      );
      set({ profile: data.profile, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  clearProfile: () => set({ profile: null }),
}));
