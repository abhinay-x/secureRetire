/* ──────────────────────────────────────────────────────────────
   lib/axios.ts – Axios instance with JWT interceptor
   ────────────────────────────────────────────────────────────── */

import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// ── Request interceptor – attach JWT ─────────────────────────
api.interceptors.request.use(
  (config) => {
    const stored = localStorage.getItem("sr-auth");
    if (stored) {
      try {
        const state = JSON.parse(stored);
        const token = state?.state?.token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // Ignore parse errors
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor – handle 401 ────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("sr-auth");
      // Only redirect if we're not already on the login page
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
