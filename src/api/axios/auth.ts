import api from "../index";

export const loginApi = (email: string, password: string) =>
  api.post("/login", { email, password });

export const meApi = () => api.get("/me");

export const logoutApi = () => api.post("/logout");

export const registerApi = (data: {
  name: string;
  email: string;
  password: string;
}) => api.post("/register", data);
