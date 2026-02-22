import React, { useEffect, useState } from "react";
import api from "../api";
import EventCard from "../components/EventCard";
import "./Events.css";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await api.get("/eventos");
      setEvents(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <div>Cargando...</div>;

  return (
    <div className="fadeUp">
      <h2 className="section-title">Eventos</h2>

      <div className="event-grid">
        {events.map((ev) => (
          <EventCard key={ev.evento_id} ev={ev} onActionComplete={load} />
        ))}
      </div>
    </div>
  );
}
