// src/utils/axios.ts
import axios from "axios";
import { useAuthStore } from "../stores/auth";

const api = axios.create({
  baseURL: "http://api-ecommerce-laravel.data/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) throw new Error("No refresh token");

        const res = await axios.post(
          "http://api-ecommerce-laravel.data/api/refresh",
          { refresh_token: refreshToken }
        );

        const newAccessToken = res.data.access_token;

        localStorage.setItem("accessToken", newAccessToken);

        try {
          const auth = useAuthStore();
          auth.accessToken = newAccessToken;
          auth.isAuthenticated = true;
        } catch (_) {
        }

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        try {
          const auth = useAuthStore();
          await auth.logout();
        } catch (_) {
          localStorage.clear();
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
