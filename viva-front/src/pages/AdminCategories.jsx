import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminCategories() {
  const [lista, setLista] = useState([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  // Para editar
  const [editId, setEditId] = useState(null);

  const load = async () => {
    const res = await api.get("/categorias");
    setLista(res.data);
  };

  useEffect(() => { load(); }, []);

  const crear = async () => {
    await api.post("/categorias", { nombre, descripcion });
    setNombre("");
    setDescripcion("");
    load();
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar categoría?")) return;
    await api.delete(`/categorias/${id}`);
    load();
  };

  const guardar = async () => {
    await api.put(`/categorias/${editId}`, {
      nombre,
      descripcion
    });
    setEditId(null);
    setNombre("");
    setDescripcion("");
    load();
  };

  return (
    <div>
      <h2>📌 Categorías</h2>

      {/* FORMULARIO CREAR / EDITAR */}
      <div className="card p-3 mb-3">
        <h5>{editId ? "Editar categoría" : "Agregar categoría"}</h5>

        <input
          className="form-control mb-2"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <textarea
          className="form-control mb-2"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        ></textarea>

        {editId ? (
          <button className="btn btn-success" onClick={guardar}>
            Guardar cambios
          </button>
        ) : (
          <button className="btn btn-primary" onClick={crear}>
            Agregar
          </button>
        )}
      </div>

      {/* LISTA */}
      <ul className="list-group">
        {lista.map((c) => (
          <li
            className="list-group-item d-flex justify-content-between align-items-center"
            key={c.categoria_id}
          >
            <div>
              <strong>{c.nombre}</strong>
              <br />
              <small className="text-muted">{c.descripcion}</small>
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-warning btn-sm"
                onClick={() => {
                  setEditId(c.categoria_id);
                  setNombre(c.nombre);
                  setDescripcion(c.descripcion);
                }}
              >
                Editar
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => eliminar(c.categoria_id)}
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
