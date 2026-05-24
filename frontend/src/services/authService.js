// frontend/src/services/authService.js

import { api } from "./api";

export const login = async (email, password) => {
  const data = await api.post("/auth/login", { email, password });

  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const getToken = () => {
  return localStorage.getItem("token");
};