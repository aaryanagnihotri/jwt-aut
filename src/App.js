import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Login from "./pages/Login";
import Analytics from "./pages/Analytics";
import Calender from "./pages/Calender";
import Compose from "./pages/Compose";
import Sidebar from "./components/sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

import "./App.css";

function Layout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}

function Unauthorized() {
  return (
    <div className="page">
      <h1 className="page-title">403 — Unauthorized</h1>
      <p className="page-subtitle">You don't have permission to view this page.</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/calendar" element={<Calender />} />
          <Route path="/compose" element={<Compose />} />

          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route path="/analytics" element={<Analytics />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/calendar" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
