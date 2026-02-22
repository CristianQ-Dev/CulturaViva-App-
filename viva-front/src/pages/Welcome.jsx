import React from "react";
import { Link } from "react-router-dom";
import "./Welcome.css";

export default function Welcome() {
  return (
    <div className="welcome-container fadeUp">
      <div className="welcome-left">
        <h1 className="welcome-title">
          Cultura <span>Viva</span>
        </h1>

        <p className="welcome-text">
          Descubre los mejores eventos culturales, participa, comenta y conecta
          con la movida artística de tu ciudad.
        </p>

        <div className="welcome-buttons">
          <Link className="btn btn-primary-custom btn-custom" to="/events">
            <i className="bi bi-calendar-event"></i> Ver eventos
          </Link>
          <Link className="btn btn-light-custom btn-custom" to="/register">
            <i className="bi bi-person-plus"></i> Registrarse
          </Link>
        </div>
      </div>

      <div className="welcome-right">
        <div className="welcome-hero"></div>
      </div>
    </div>
  );
}
