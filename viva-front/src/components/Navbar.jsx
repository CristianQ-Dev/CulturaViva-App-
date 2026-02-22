import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => {
    logoutUser();
    navigate("/login");
  };

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-navbar shadow">
      <div className="container-fluid">

        {/* LOGO */}
        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-people-fill me-2"></i>
          Cultura Viva
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navContent">
          
          {/* MENÚ PRINCIPAL (EVENTOS, LUGARES, ETC.) */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link" to="/events">
                <i className="bi bi-calendar-event me-1"></i>
                Eventos
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/lugares">
                <i className="bi bi-geo-alt-fill me-1"></i>
                Lugares
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categorias">
                <i className="bi bi-tags-fill me-1"></i>
                Categorías
              </Link>
            </li>

          </ul>

          {/* DERECHA (LOGIN / PERFIL / LOGOUT) */}
          <ul className="navbar-nav ms-auto">

            {!user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Iniciar sesión
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    <i className="bi bi-person-plus-fill me-1"></i>
                    Registrarte
                  </Link>
                </li>
              </>
            )}

            {user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    <i className="bi bi-person-circle me-1"></i>
                    {user.nombre || user.email}
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-outline-light ms-2"
                    onClick={logout}
                  >
                    <i className="bi bi-box-arrow-right me-1"></i>
                    Salir
                  </button>
                </li>
              </>
            )}

            {/* Botón Modo Oscuro */}
            <li className="nav-item">
              <button className="btn-toggle-theme" onClick={toggleTheme}>
                <i className="bi bi-brightness-high theme-icon"></i>
              </button>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}
