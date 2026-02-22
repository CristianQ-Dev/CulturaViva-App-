import React from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="card card-custom p-4">
      <h2 className="fw-bold mb-4">Panel de Administración</h2>
      <p className="text-muted">Gestiona la plataforma desde aquí.</p>

      <div className="d-grid gap-3 mt-3">

        <Link className="btn btn-primary-custom btn-custom" to="/admin/categorias">
          <i className="bi bi-tags"></i> Gestionar Categorías
        </Link>

        <Link className="btn btn-primary-custom btn-custom" to="/admin/lugares">
          <i className="bi bi-geo-alt"></i> Gestionar Lugares
        </Link>

        <Link className="btn btn-primary-custom btn-custom" to="/create-event">
          <i className="bi bi-plus-circle"></i> Crear Evento
        </Link>

      </div>
    </div>
  );
}
