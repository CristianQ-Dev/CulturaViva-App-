        import React, { useState, useContext } from "react";
        import { useNavigate } from "react-router-dom";
        import { login } from "../services/auth";
        import { AuthContext } from "../context/AuthContext";
        import "./Auth.css";

        export default function Login() {
          const { loginUser } = useContext(AuthContext);
          const navigate = useNavigate();

          const [email, setEmail] = useState("");
          const [contrasena, setContrasena] = useState("");
          const [err, setErr] = useState(null);

          const submit = async (e) => {
            e.preventDefault();
            try {
              const user = await login(email, contrasena);
              loginUser(user); // 🔥 guardar en contexto

              if (user.role === "admin") navigate("/admin");
              else if (user.role === "organizador") navigate("/organizer");
              else navigate("/events");

            } catch (error) {
              setErr(error.response?.data?.mensaje || "Error iniciando sesión");
            }
          };

          return (
            <div className="auth-container fadeUp">
              <div className="auth-card card-custom">
                <h2 className="auth-title">Iniciar sesión</h2>

                {err && <div className="auth-error">{err}</div>}

                <form onSubmit={submit}>
                  <input
                    className="input-custom mb-2"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <input
                    className="input-custom mb-2"
                    type="password"
                    placeholder="Contraseña"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                    required
                  />

                  <button className="btn btn-primary-custom btn-custom w-100">
                    Entrar
                  </button>
                </form>
              </div>
            </div>
          );
        }
