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

// ── Response interceptor – handle 401 with token refresh ─────
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retried, try refreshing the token
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/login") &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      if (isRefreshing) {
        // Queue requests while refresh is in progress
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(api(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const stored = localStorage.getItem("sr-auth");
        if (stored) {
          const state = JSON.parse(stored);
          const refreshToken = state?.state?.refreshToken;

          if (refreshToken) {
            const { data } = await axios.post(
              `${API_BASE}/auth/refresh`,
              {},
              {
                headers: {
                  Authorization: `Bearer ${refreshToken}`,
                  "Content-Type": "application/json",
                },
              }
            );

            // Update the stored token
            state.state.token = data.access_token;
            localStorage.setItem("sr-auth", JSON.stringify(state));

            processQueue(null, data.access_token);

            // Retry original request with new token
            originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
            return api(originalRequest);
          }
        }
      } catch (refreshError) {
        processQueue(refreshError, null);
        // Refresh failed – clear auth and redirect to login
        localStorage.removeItem("sr-auth");
        if (!window.location.pathname.includes("/login")) {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // For non-401 errors or auth endpoints, just reject
    if (error.response?.status === 401) {
      localStorage.removeItem("sr-auth");
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
