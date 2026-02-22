import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminPlaces() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    direccion: "",
    ciudad: "",
    capacidad: ""
  });

  const [editId, setEditId] = useState(null); // ← para saber si estamos editando

  const load = async () => {
    const res = await api.get("/lugares");
    setLista(res.data);
  };

  useEffect(() => { load(); }, []);

  const crear = async () => {
    if (!form.nombre || !form.direccion || !form.ciudad) {
      return alert("Todos los campos son obligatorios");
    }

    await api.post("/lugares", {
      ...form,
      capacidad: Number(form.capacidad) || null
    });

    setForm({ nombre: "", direccion: "", ciudad: "", capacidad: "" });
    load();
  };

  const eliminar = async (id) => {
    await api.delete(`/lugares/${id}`);
    load();
  };

  // ------------------ EDITAR -------------------------
  const editar = (lugar) => {
    setEditId(lugar.lugar_id);
    setForm({
      nombre: lugar.nombre,
      direccion: lugar.direccion,
      ciudad: lugar.ciudad,
      capacidad: lugar.capacidad
    });
  };

  const guardarEdicion = async () => {
    await api.put(`/lugares/${editId}`, {
      ...form,
      capacidad: Number(form.capacidad) || null
    });

    setEditId(null);
    setForm({ nombre: "", direccion: "", ciudad: "", capacidad: "" });
    load();
  };

  const cancelarEdicion = () => {
    setEditId(null);
    setForm({ nombre: "", direccion: "", ciudad: "", capacidad: "" });
  };

  return (
    <div>
      <h2>Lugares</h2>

      <div className="card p-3 mb-3">

        <input
          className="form-control mb-2"
          placeholder="Nombre"
          value={form.nombre}
          onChange={e => setForm({ ...form, nombre: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Dirección"
          value={form.direccion}
          onChange={e => setForm({ ...form, direccion: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Ciudad"
          value={form.ciudad}
          onChange={e => setForm({ ...form, ciudad: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Capacidad (opcional)"
          type="number"
          value={form.capacidad}
          onChange={e => setForm({ ...form, capacidad: e.target.value })}
        />

        {editId ? (
          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={guardarEdicion}>
              Guardar cambios
            </button>
            <button className="btn btn-secondary" onClick={cancelarEdicion}>
              Cancelar
            </button>
          </div>
        ) : (
          <button className="btn btn-primary" onClick={crear}>
            Agregar lugar
          </button>
        )}
      </div>

      <ul className="list-group">
        {lista.map((p) => (
          <li
            className="list-group-item d-flex justify-content-between align-items-center"
            key={p.lugar_id}
          >
            <div>
              <strong>{p.nombre}</strong> — {p.direccion} — {p.ciudad} — Cap:{" "}
              {p.capacidad}
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-warning btn-sm"
                onClick={() => editar(p)}
              >
                Editar
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => eliminar(p.lugar_id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
