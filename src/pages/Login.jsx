// src/pages/Login.jsx
import React, { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, selectAuth, clearError } from "../features/auth/authSlice";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { token, status, error } = useSelector(selectAuth);

  if (token) {
    const redirectTo = location.state?.from?.pathname || "/calendar";
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(loginUser({ username, password }));
    if (loginUser.fulfilled.match(result)) {
      navigate(location.state?.from?.pathname || "/calendar", { replace: true });
    }
  };

  const fillDemo = (role) => {
    if (role === "admin") {
      setUsername("admin");
      setPassword("admin123");
    } else {
      setUsername("john");
      setPassword("john123");
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-mark">JA</div>
        <h1 className="auth-title">Sign in</h1>
        <p className="auth-subtitle">Access your workspace with a signed JWT.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-label" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            className="auth-input"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label className="auth-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="auth-input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <div className="auth-error">{error}</div>}

          <button className="auth-submit" type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="auth-demo">
          <span>Demo accounts</span>
          <div className="auth-demo-buttons">
            <button type="button" onClick={() => fillDemo("admin")}>
              admin / admin123
            </button>
            <button type="button" onClick={() => fillDemo("user")}>
              john / john123
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
