import React, { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { logout as apiLogout, getCurrentUser } from "../services/auth";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const decodeToken = (token) => {
    try {
      const d = jwtDecode(token);
      return {
        usuario_id: d.usuario_id,
        email: d.email,
        role: d.rol,   // 🔥 unificado
        nombre: d.nombre,
        exp: d.exp
      };
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      return;
    }

    const decoded = decodeToken(token);

    if (!decoded || (decoded.exp && decoded.exp < Date.now() / 1000)) {
      apiLogout();
      setUser(null);
      return;
    }

    setUser(getCurrentUser());
  }, []);

  const loginUser = (dataUser) => {
    setUser(dataUser);
  };

  const logoutUser = () => {
    apiLogout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}
