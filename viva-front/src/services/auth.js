import api from "../api";
import { jwtDecode } from "jwt-decode";

export async function login(email, contrasena) {
  const res = await api.post("/api/auth/login", { email, contrasena });

  const token = res.data.token;
  if (!token) throw new Error("Token no recibido");

  localStorage.setItem("token", token);

  const decoded = jwtDecode(token);

  const user = {
    usuario_id: decoded.usuario_id,
    email: decoded.email,
    role: decoded.rol,  // 🔥 siempre como "role"
    nombre: decoded.nombre,
    token
  };

  localStorage.setItem("user", JSON.stringify(user));
  return user;
}

export async function register(data) {
  const res = await api.post("/api/auth/register", data);
  return res.data;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getCurrentUser() {
  const u = localStorage.getItem("user");
  if (!u) return null;
  try {
    return JSON.parse(u);
  } catch {
    return null;
  }
}

export function getToken() {
  return localStorage.getItem("token");
}
