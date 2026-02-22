import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { AuthContext } from "../context/AuthContext";

export default function EventDetails(){
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [ev, setEv] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [valoraciones, setValoraciones] = useState([]);
  const [nuevoTexto, setNuevoTexto] = useState("");
  const [puntuacion, setPuntuacion] = useState(5);

  const loadAll = async () => {
    try {
      const [rEv, rCom, rVal] = await Promise.all([
        api.get(`/eventos/${id}`),
        api.get(`/comentarios?evento_id=${id}`),
        api.get(`/valoraciones?evento_id=${id}`)
      ]);
      setEv(rEv.data);
      setComentarios(rCom.data);
      setValoraciones(rVal.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(()=>{ loadAll(); },[id]);

  const comentar = async (e) => {
    e.preventDefault();
    if (!user) return alert("Inicia sesión para comentar");
    try {
      const res = await api.post("/comentarios", { usuario_id: user.usuario_id, evento_id: id, texto: nuevoTexto });
      setComentarios(prev => [res.data, ...prev]);
      setNuevoTexto("");
    } catch (err) {
      alert(err.response?.data?.mensaje || "Error comentando");
    }
  };

  const eliminarComentario = async (comentario_id) => {
    if (!window.confirm("Eliminar comentario?")) return;
    try {
      await api.delete(`/comentarios/${comentario_id}`);
      setComentarios(prev => prev.filter(c => c.comentario_id !== comentario_id));
    } catch (e) {
      alert(e.response?.data?.mensaje || "Error eliminando");
    }
  };

  const valorar = async () => {
    if (!user) return alert("Inicia sesión para valorar");
    try {
      const res = await api.post("/valoraciones", { usuario_id: user.usuario_id, evento_id: id, puntuacion });
      setValoraciones(prev => [res.data, ...prev]);
    } catch (e) {
      alert(e.response?.data?.mensaje || "Error valorando");
    }
  };

  const asistir = async () => {
    if (!user) return alert("Inicia sesión para inscribirte");
    try {
      await api.post("/asistencias", { usuario_id: user.usuario_id, evento_id: id });
      alert("Inscrito");
    } catch (e) {
      alert(e.response?.data?.mensaje || "Error");
    }
  };

  if (!ev) return <div>Cargando...</div>;

  return (
    <div className="card card-custom p-4">
      <h2 className="fw-bold">{ev.nombre}</h2>
      <p className="text-muted">{ev.categoria || ev.categoria_nombre} • {ev.lugar || ev.lugar_nombre}</p>
      <p>{ev.descripcion}</p>
      <div className="d-flex gap-2">
        {user ? (
          <>
            <button className="btn btn-success-custom btn-custom" onClick={asistir}><i className="bi bi-person-plus"></i> Asistir</button>
          </>
        ) : (
          <a className="btn btn-primary-custom btn-custom" href="/login">Inicia sesión para participar</a>
        )}
      </div>

      <hr />

      <div>
        <h5>Valoraciones</h5>
        <div className="d-flex align-items-center gap-2 mb-2">
          <input type="number" min="1" max="5" value={puntuacion} onChange={e=>setPuntuacion(e.target.value)} className="form-control w-auto input-custom"/>
          <button className="btn btn-primary-custom btn-custom" onClick={valorar}><i className="bi bi-star"></i> Valorar</button>
        </div>
        <ul className="list-unstyled">
          {valoraciones.map(v => <li key={v.valoracion_id}><strong>{v.usuario}</strong>: {v.puntuacion}</li>)}
        </ul>
      </div>

      <hr />

      <div>
        <h5>Comentarios</h5>
        {user && (
          <form onSubmit={comentar} className="mb-3">
            <textarea required className="form-control input-custom mb-2" value={nuevoTexto} onChange={e=>setNuevoTexto(e.target.value)} placeholder="Escribe tu comentario..."/>
            <button className="btn btn-primary-custom btn-custom"><i className="bi bi-chat-dots"></i> Comentar</button>
          </form>
        )}
        <div className="d-grid gap-2">
          {comentarios.map(c => (
            <div key={c.comentario_id} className="card p-3">
              <div className="d-flex justify-content-between">
                <div><strong>{c.usuario}</strong> <span className="text-muted small">• {new Date(c.fecha_creacion || c.fecha || c.created_at || "").toLocaleString()}</span></div>
                {(user && (user.role === "admin" || user.usuario_id === c.usuario_id)) && (
                  <button className="btn btn-sm btn-danger-custom" onClick={()=>eliminarComentario(c.comentario_id)}><i className="bi bi-trash"></i></button>
                )}
              </div>
              <p className="mt-2">{c.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
