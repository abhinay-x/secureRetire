/* ──────────────────────────────────────────────────────────────
   hooks/useAuth.ts – Convenience hook for auth actions
   ────────────────────────────────────────────────────────────── */

import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useUserStore } from "@/store/userStore";
import { useSimulationStore } from "@/store/simulationStore";

export function useAuth() {
  const navigate = useNavigate();
  const {
    token,
    user,
    isAuthenticated,
    login: authLogin,
    register: authRegister,
    logout: authLogout,
  } = useAuthStore();
  const { fetchProfile, clearProfile } = useUserStore();
  const { resetStore } = useSimulationStore();

  const login = async (email: string, password: string) => {
    await authLogin(email, password);
    // Fetch user profile right after login
    try {
      await fetchProfile();
    } catch {
      // Profile fetch failure shouldn't block dashboard access
    }
    navigate("/dashboard");
  };

  const register = async (email: string, password: string, name: string) => {
    await authRegister(email, password, name);
    // Don't navigate here – let the calling component handle navigation
    // (Register.tsx shows a success state then redirects)
  };

  const logout = () => {
    authLogout();
    clearProfile();
    resetStore();
    navigate("/login");
  };

  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    logout,
  };
}
