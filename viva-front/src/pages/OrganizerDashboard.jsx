import React, { useEffect, useState } from 'react';
import api from '../api';
import { getCurrentUser } from '../services/auth';
import { Link } from 'react-router-dom';

export default function OrganizerDashboard() {
  const u = getCurrentUser();
  const [events, setEvents] = useState([]);

  // Cargar eventos del organizador
  const loadEvents = async () => {
    try {
      const res = await api.get('/eventos');

      const list = (res.data || []).filter(
        ev =>
          ev.organizador_id === u.id ||
          ev.organizador === u.email ||
          ev.userId === u.id
      );

      setEvents(list);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // 👉 ELIMINAR EVENTO
  const eliminarEvento = async (id) => {
    const confirmar = window.confirm("¿Seguro que quieres eliminar este evento?");
    if (!confirmar) return;

    try {
      await api.delete(`/eventos/${id}`);
      alert("Evento eliminado correctamente.");
      loadEvents(); // recargar lista
    } catch (err) {
      console.error(err);
      alert("Error eliminando el evento.");
    }
  };

  return (
    <div>
      <h2>Panel de organizador</h2>

      <Link to="/create-event" className="btn btn-success mb-3">
        Crear nuevo evento
      </Link>

      <div style={{ marginTop: 12 }}>
        {events.length === 0 ? (
          <div>No tienes eventos.</div>
        ) : (
          events.map(ev => (
            <div
              key={ev.evento_id || ev.id}
              style={{
                border: '1px solid #ddd',
                padding: 12,
                marginBottom: 12,
                borderRadius: 8
              }}
            >
              <h3>{ev.titulo || ev.nombre}</h3>
              <p>{ev.descripcion?.slice(0, 150)}</p>

              <div style={{ marginTop: 10 }}>
                {/* Ver detalles */}
                <Link
                  to={`/events/${ev.evento_id || ev.id}`}
                  className="btn btn-primary btn-sm"
                  style={{ marginRight: 10 }}
                >
                  Ver detalles
                </Link>

                {/* Editar */}
                <Link
                  to={`/eventos/${ev.evento_id || ev.id}/edit`}
                  className="btn btn-warning btn-sm"
                  style={{ marginRight: 10 }}
                >
                  Editar
                </Link>

                {/* Eliminar */}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => eliminarEvento(ev.evento_id || ev.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
