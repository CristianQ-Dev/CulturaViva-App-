import React, { useContext, useEffect, useState } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";

export default function Profile(){
  const { user, loginUser } = useContext(AuthContext);
  const [form, setForm] = useState({ nombre:'', email:'', ciudad:'', fecha_nacimiento:'' });
  const [msg, setMsg] = useState(null);

  useEffect(()=> {
    if (!user) return;
    // intenta traer del backend
    api.get(`/usuarios/${user.usuario_id}`).then(res => {
      setForm({
        nombre: res.data.nombre || "",
        email: res.data.email || "",
        ciudad: res.data.ciudad || "",
        fecha_nacimiento: res.data.fecha_nacimiento || ""
      });
    }).catch(()=> {
      setForm({ nombre: user.nombre || "", email: user.email || "" });
    });
  },[user]);

  const save = async (e) => {
  e.preventDefault();
  try {
    // ⚠️ Solo enviamos los campos permitidos
    const payload = {
      nombre: form.nombre,
      email: form.email,
      ciudad: form.ciudad,
      fecha_nacimiento: form.fecha_nacimiento
    };

    const res = await api.put(`/usuarios/${user.usuario_id}`, payload);

    setMsg("Perfil actualizado");

    // actualizar user local sin tocar rol ni usuario_id
    const updated = { 
      ...user, 
      nombre: res.data.nombre, 
      email: res.data.email, 
      ciudad: res.data.ciudad, 
      fecha_nacimiento: res.data.fecha_nacimiento 
    };

    localStorage.setItem("user", JSON.stringify(updated));
    loginUser(localStorage.getItem("token")); 
  } catch (e) {
    console.error(e);
    setMsg("Error actualizando");
  }
};


  return (
    <div className="card card-custom p-4">
      <h3>Mi perfil</h3>
      <form onSubmit={save}>
        <input className="form-control input-custom mb-2" value={form.nombre} onChange={e=>setForm({...form, nombre:e.target.value})} required />
        <input className="form-control input-custom mb-2" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        <input className="form-control input-custom mb-2" value={form.ciudad} onChange={e=>setForm({...form, ciudad:e.target.value})} />
        <input type="date" className="form-control input-custom mb-2" value={form.fecha_nacimiento} onChange={e=>setForm({...form, fecha_nacimiento:e.target.value})} />
        <button className="btn btn-primary-custom btn-custom">Guardar</button>
        {msg && <div className="mt-2">{msg}</div>}
      </form>
    </div>
  );
}
