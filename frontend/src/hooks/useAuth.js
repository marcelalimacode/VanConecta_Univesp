// frontend/src/hooks/useAuth.js

import { useState, useEffect } from "react";
import { login, logout, getToken } from "../services/authService";

const useAuth = () => {
  const [token, setToken] = useState(getToken());

  const signIn = async (email, password) => {
    const data = await login(email, password);
    setToken(data.token);
    return data;
  };

  const signOut = () => {
    logout();
    setToken(null);
  };

  useEffect(() => {
    setToken(getToken());
  }, []);

  return {
    token,
    signIn,
    signOut,
    isAuthenticated: !!token,
  };
};

export default useAuth;