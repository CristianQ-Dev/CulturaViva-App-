import React, { useState } from "react";
import { register } from "../services/auth";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();
  const [err, setErr] = useState(null);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    contrasena: "",
    ciudad: "",
    fecha_nacimiento: "",
    rol: "usuario",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      alert("Registro exitoso");
      navigate("/login");
    } catch (error) {
      setErr(error.response?.data?.mensaje || "Error en el registro");
    }
  };

  return (
    <div className="auth-container fadeUp">
      <div className="auth-card card-custom">
        <h2 className="auth-title">Crear cuenta</h2>

        <form onSubmit={submit}>
          <input
            className="input-custom mb-2"
            placeholder="Nombre completo"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />

          <input
            className="input-custom mb-2"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            className="input-custom mb-2"
            type="password"
            placeholder="Contraseña"
            value={form.contrasena}
            onChange={(e) =>
              setForm({ ...form, contrasena: e.target.value })
            }
            required
          />

          <input
            className="input-custom mb-2"
            placeholder="Ciudad"
            value={form.ciudad}
            onChange={(e) => setForm({ ...form, ciudad: e.target.value })}
          />

          <label>Fecha de nacimiento</label>
          <input
            type="date"
            className="input-custom mb-2"
            value={form.fecha_nacimiento}
            onChange={(e) =>
              setForm({ ...form, fecha_nacimiento: e.target.value })
            }
          />

          <label>Rol:</label>
          <select
            className="input-custom mb-2"
            value={form.rol}
            onChange={(e) => setForm({ ...form, rol: e.target.value })}
          >
            <option value="usuario">Usuario</option>
            <option value="organizador">Organizador</option>
          </select>

          {err && <div className="auth-error">{err}</div>}

          <button className="btn btn-primary-custom btn-custom w-100">
            Registrarme
          </button>
        </form>
      </div>
    </div>
  );
}
