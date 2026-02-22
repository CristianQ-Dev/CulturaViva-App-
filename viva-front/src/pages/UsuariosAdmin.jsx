import { useEffect, useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";

export default function UsuariosAdmin() {
  const { user } = useContext(AuthContext);

  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  // Estados para edición
  const [editando, setEditando] = useState(false);
  const [usuarioEdit, setUsuarioEdit] = useState({
    usuario_id: "",
    nombre: "",
    email: "",
    ciudad: "",
    rol: "",
  });

  const fetchUsuarios = async () => {
    try {
      const response = await api.get("/usuarios");
      setUsuarios(response.data);
    } catch (error) {
      console.error("Error cargando usuarios:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // Abrir formulario de edición
  const handleEditar = (u) => {
    setUsuarioEdit({
      usuario_id: u.usuario_id,
      nombre: u.nombre,
      email: u.email,
      ciudad: u.ciudad || "",
      rol: u.rol,
    });
    setEditando(true);
  };

  // Guardar cambios
  const guardarCambios = async () => {
    try {
      await api.put(`/usuarios/${usuarioEdit.usuario_id}`, usuarioEdit);
      alert("Usuario actualizado correctamente");

      setEditando(false);
      fetchUsuarios();
    } catch (error) {
      console.error("Error actualizando usuario:", error);
      alert("Error al actualizar usuario");
    }
  };

  const eliminarUsuario = async (id) => {
    if (!confirm("¿Seguro que quieres eliminar este usuario?")) return;

    try {
      await api.delete(`/usuarios/${id}`);
      alert("Usuario eliminado");
      fetchUsuarios();
    } catch (error) {
      console.error("Error eliminando usuario:", error);
    }
  };

  if (loading) return <p className="text-center mt-4">Cargando usuarios...</p>;

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Usuarios registrados</h2>

      {/* ============================
          FORMULARIO DE EDICIÓN
      ============================ */}
      {editando && (
        <div className="card p-3 mb-4 shadow">
          <h4>Editar usuario</h4>

          <label>Nombre:</label>
          <input
            type="text"
            className="form-control mb-2"
            value={usuarioEdit.nombre}
            onChange={(e) =>
              setUsuarioEdit({ ...usuarioEdit, nombre: e.target.value })
            }
          />

          <label>Email:</label>
          <input
            type="email"
            className="form-control mb-2"
            value={usuarioEdit.email}
            onChange={(e) =>
              setUsuarioEdit({ ...usuarioEdit, email: e.target.value })
            }
          />

          <label>Ciudad:</label>
          <input
            type="text"
            className="form-control mb-2"
            value={usuarioEdit.ciudad}
            onChange={(e) =>
              setUsuarioEdit({ ...usuarioEdit, ciudad: e.target.value })
            }
          />

          <label>Rol:</label>
          <select
            className="form-control mb-3"
            value={usuarioEdit.rol}
            onChange={(e) =>
              setUsuarioEdit({ ...usuarioEdit, rol: e.target.value })
            }
          >
            <option value="usuario">Usuario</option>
            <option value="organizador">Organizador</option>
            <option value="admin">Admin</option>
          </select>

          <button className="btn btn-success me-2" onClick={guardarCambios}>
            Guardar
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => setEditando(false)}
          >
            Cancelar
          </button>
        </div>
      )}

      {/* ============================
          TABLA DE USUARIOS
      ============================ */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Ciudad</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((u) => (
            <tr key={u.usuario_id}>
              <td>{u.usuario_id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.ciudad || "—"}</td>
              <td>{u.rol}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEditar(u)}
                >
                  Editar
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => eliminarUsuario(u.usuario_id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
