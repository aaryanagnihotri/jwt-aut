// src/components/ProtectedRoute.js
//
// Guards nested routes: redirects to /login unless a valid, unexpired
// JWT is present. Wrap route groups with <ProtectedRoute /> in App.js.

import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAuth } from "../features/auth/authSlice";
import { isTokenExpired } from "../utils/jwt";

export default function ProtectedRoute() {
  const { token } = useSelector(selectAuth);
  const location = useLocation();

  if (!token || isTokenExpired(token)) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
