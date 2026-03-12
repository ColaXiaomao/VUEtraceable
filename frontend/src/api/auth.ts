import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  headers: { "Content-Type": "application/json" }
});

// 自动带上 token
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (username: string, password: string) =>
  api.post<{ access_token: string; token_type: string }>("/auth/login", {
    username,
    password
  });

export const getMe = () => api.get("/auth/me");