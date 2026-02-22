import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import UsuariosAdmin from "./pages/UsuariosAdmin";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EventsList from "./pages/EventsList";
import EventDetails from "./pages/EventDetails";
import CreateEditEvent from "./pages/CreateEditEvent";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import AdminCategories from "./pages/AdminCategories";
import AdminPlaces from "./pages/AdminPlaces";
import Profile from "./pages/Profile";
import Lugares from "./pages/Lugares";
import Categorias from "./pages/Categorias";
import MisAsistencias from "./pages/MisAsistencias";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

export default function App() {
  const location = useLocation();

  // Ocultar SOLO el Sidebar en login y register
  const hideSidebar = ["/login", "/register"].includes(location.pathname);

  return (
    <>
      {/* Navbar SIEMPRE visible */}
      <Navbar />

      {/* Sidebar oculto SOLO en login/register */}
      {!hideSidebar && <Sidebar />}

      {/* Ajustar margen cuando NO hay sidebar */}
      <main
        className="main-content"
        style={{
          marginLeft: hideSidebar ? 0 : ""
        }}
      >
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/events" element={<EventsList />} />
          <Route path="/events/:id" element={<EventDetails />} />

          <Route path="/lugares" element={<Lugares />} />
          <Route path="/categorias" element={<Categorias />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/mis-asistencias" element={<MisAsistencias />} />

          </Route>

          <Route element={<RoleRoute allowed={["organizador", "admin"]} />}>
            <Route path="/create-event" element={<CreateEditEvent />} />
            <Route path="/eventos/:id/edit" element={<CreateEditEvent />} />
            <Route path="/organizer" element={<OrganizerDashboard />} />
          </Route>

          <Route element={<RoleRoute allowed={["admin"]} />}>
            <Route path="/admin/categorias" element={<AdminCategories />} />
            <Route path="/admin/lugares" element={<AdminPlaces />} />
            <Route path="/admin/usuarios" element={<UsuariosAdmin />} />
            <Route path="/admin/usuarios/id" element={<UsuariosAdmin />} />
            

          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}
