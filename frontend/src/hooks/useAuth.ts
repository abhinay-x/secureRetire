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
  const { clearProfile } = useUserStore();

  const login = async (email: string, password: string) => {
    await authLogin(email, password);
    navigate("/dashboard");
  };

  const register = async (email: string, password: string) => {
    await authRegister(email, password);
    navigate("/login");
  };

  const logout = () => {
    authLogout();
    clearProfile();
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
