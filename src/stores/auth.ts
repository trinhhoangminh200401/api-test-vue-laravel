import { defineStore } from "pinia";
import { loginApi, meApi, logoutApi } from "../api/axios/auth";
interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
  }),

  actions: {
    async login(email: string, password: string) {
      const res = await loginApi(email, password);

      this.accessToken = res.data.access_token;
      this.refreshToken = res.data.refresh_token;
      this.isAuthenticated = true;

      localStorage.setItem("accessToken", this.accessToken!);
      localStorage.setItem("refreshToken", this.refreshToken!);

      await this.fetchUser();
    },

    async fetchUser() {
      const res = await meApi();
      this.user = res.data;
    },

    async logout() {
      try {
        await logoutApi();
      } catch (err) {
        console.warn("Logout request failed");
      }

      this.user = null;
      this.accessToken = null;
      this.refreshToken = null;
      this.isAuthenticated = false;

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    },

    loadFromStorage() {
      this.accessToken = localStorage.getItem("accessToken");
      this.refreshToken = localStorage.getItem("refreshToken");
      this.isAuthenticated = !!this.accessToken;

      if (this.isAuthenticated) {
        this.fetchUser();
      }
    },
  },
});
