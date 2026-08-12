// src/pages/Analytics.jsx
//
// Admin-only page (guarded by RoleRoute) that inspects the current JWT's
// claims to demonstrate what's inside the token issued at login.
import React from "react";
import { useSelector } from "react-redux";
import { selectAuth } from "../features/auth/authSlice";
import { decodeToken } from "../utils/jwt";

export default function Analytics() {
  const { token, user } = useSelector(selectAuth);
  const claims = decodeToken(token) || {};

  const stats = [
    { label: "Signed-in users (demo)", value: 2 },
    { label: "Active role", value: user?.role },
    { label: "Token algorithm", value: "HS256" },
  ];

  return (
    <div className="page">
      <h1 className="page-title">Analytics</h1>
      <p className="page-subtitle">
        Visible only to the <strong>admin</strong> role, enforced by RoleRoute.
      </p>

      <div className="stat-row">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <span className="stat-value">{String(s.value)}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="panel">
        <h2 className="panel-title">Decoded JWT claims</h2>
        <pre className="claims-block">{JSON.stringify(claims, null, 2)}</pre>
      </div>
    </div>
  );
}
