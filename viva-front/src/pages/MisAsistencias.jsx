import React, { useEffect, useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./MisAsistencias.css";

export default function MisAsistencias() {
  const { user } = useContext(AuthContext);
  const [asistencias, setAsistencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAsistencias = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const response = await api.get(`/asistencias/usuario/${user.usuario_id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setAsistencias(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.mensaje || "No se pudieron cargar tus asistencias");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAsistencias();
  }, [user]);

  const eliminarAsistencia = async (evento_id) => {
    if (!window.confirm("¿Deseas cancelar tu asistencia a este evento?")) return;

    try {
      await api.delete(`/asistencias/${user.usuario_id}/${evento_id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      // Refrescar la lista
      fetchAsistencias();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.mensaje || "Error al cancelar asistencia");
    }
  };

  if (!user) return <p>Debes iniciar sesión para ver tus asistencias.</p>;
  if (loading) return <p>Cargando tus asistencias...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (asistencias.length === 0) return <p>No tienes asistencias registradas.</p>;

  return (
    <div className="mis-asistencias">
      <h2>Mis Asistencias</h2>
      {asistencias.map((ev) => {
        const fecha = ev.fecha
          ? new Date(ev.fecha).toLocaleDateString("es-CO", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "Fecha no disponible";

        const hora = ev.hora || "Sin hora";
        const categoria = ev.categoria_nombre || ev.categoria || "Categoría";
        const lugar = ev.lugar_nombre || ev.lugar || ev.lugar_direccion || "Lugar";

        return (
          <div key={ev.evento_id} className="asistencia-card card-custom fadeUp">
            <div className="event-header">
              <h5 className="event-title">{ev.evento}</h5>
              <span className="event-tag">{categoria}</span>
            </div>

            <p className="event-date">
              <i className="bi bi-clock"></i> {fecha} – {hora}
            </p>

            <p className="event-location">
              <i className="bi bi-geo-alt"></i> {lugar}
            </p>

            <div className="event-buttons">
              <Link
                to={`/events/${ev.evento_id}`}
                className="btn btn-primary-custom btn-custom"
              >
                <i className="bi bi-eye"></i> Ver detalles
              </Link>

              {/* Solo el usuario logueado puede cancelar su propia asistencia */}
              {user?.role === "usuario" && (
                <button
                  className="btn btn-danger-custom btn-custom"
                  onClick={() => eliminarAsistencia(ev.evento_id)}
                >
                  <i className="bi bi-trash"></i> Cancelar asistencia
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
