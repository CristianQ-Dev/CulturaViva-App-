import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Sidebar.css";

export default function Sidebar() {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="sidebar fadeUp">
      <h3 className="sidebar-title">Panel</h3>

      <ul className="sidebar-menu">

        {/* --------------------- USUARIO NORMAL -------------------- */}
        {user.role === "usuario" && (
          <>
            <li><Link to="/events">🎭 Explorar eventos</Link></li>
            <li><Link to="/profile">👤 Mi perfil</Link></li>
            <li><Link to="/mis-asistencias">🟢 Mis asistencias</Link></li>
          </>
        )}

        {/* --------------------- ORGANIZADOR -------------------- */}
        {user.role === "organizador"  && (
          <>
            <li><Link to="/create-event">➕ Crear evento</Link></li>
            <li><Link to="/organizer">📊 Dashboard organizador</Link></li>
          </>
        )}

        {/* --------------------- ADMIN -------------------- */}
        {user.role === "admin" && (
          <>
            <li><Link to="/create-event">➕ Crear evento</Link></li>
            <li><Link to="/organizer">📊 Dashboard organizador</Link></li>
            <li><Link to="/admin/categorias">🏷 Categorías</Link></li>
            <li><Link to="/admin/lugares">📍 Lugares</Link></li>
            <li><Link to="/admin/usuarios">🧑‍💼 Usuarios</Link></li>
          </>
        )}
      </ul>
    </div>
  );
}
