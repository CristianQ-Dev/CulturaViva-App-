import React, { useContext } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import "./EventCard.css";

export default function EventCard({ ev, onActionComplete }) {
  const { user } = useContext(AuthContext);

  const categoria = ev.categoria_nombre || ev.categoria || "Categoría";
  const lugar = ev.lugar_nombre || ev.lugar || ev.direccion || "Lugar";

  const fecha = ev.fecha
    ? new Date(ev.fecha).toLocaleDateString("es-CO", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Fecha no disponible";

  const hora = ev.hora || "Sin hora";

  const descripcion =
    ev.descripcion && ev.descripcion.length > 120
      ? ev.descripcion.slice(0, 120) + "..."
      : ev.descripcion || "Sin descripción";

  const asistir = async () => {
    if (!user) return alert("Debes iniciar sesión para asistir");
    try {
      await api.post("/asistencias", {
        usuario_id: user.usuario_id,
        evento_id: ev.evento_id,
      });
      alert("Registrado como asistente");
    } catch {
      alert("Error registrando asistencia");
    }
  };

  return (
    <div className="event-card card-custom fadeUp">
      <div className="event-content">
        <div className="event-header">
          <h5 className="event-title">{ev.nombre}</h5>
          <span className="event-tag">{categoria}</span>
        </div>

        <p className="event-date">
          <i className="bi bi-clock"></i> {fecha} – {hora}
        </p>

        <p className="event-desc">{descripcion}</p>

        <p className="event-location">
          <i className="bi bi-geo-alt"></i> {lugar}
        </p>

        {/* Botones solo para usuario normal */}
        {user?.role === "usuario" && (
          <div className="event-buttons">
            <Link
              to={`/events/${ev.evento_id}`}
              className="btn btn-primary-custom btn-custom"
            >
              <i className="bi bi-eye"></i> Ver detalles
            </Link>

            <button
              className="btn btn-success-custom btn-custom"
              onClick={asistir}
            >
              <i className="bi bi-person-plus"></i> Asistir
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
