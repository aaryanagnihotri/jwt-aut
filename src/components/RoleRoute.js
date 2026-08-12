// src/components/RoleRoute.js
//
// Guards nested routes by role, e.g. <RoleRoute allowedRoles={["admin"]} />.
// Assumes ProtectedRoute has already confirmed a valid token exists.

import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAuth } from "../features/auth/authSlice";

export default function RoleRoute({ allowedRoles }) {
  const { user } = useSelector(selectAuth);

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
