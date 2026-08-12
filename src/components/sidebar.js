// src/components/sidebar.js
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectAuth } from "../features/auth/authSlice";

const NAV_ITEMS = [
  { to: "/calendar", label: "Calendar", roles: ["admin", "user"] },
  { to: "/compose", label: "Compose", roles: ["admin", "user"] },
  { to: "/analytics", label: "Analytics", roles: ["admin"] },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(selectAuth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const initials = (user?.name || user?.username || "?")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-mark">JA</span>
        <span className="sidebar-brand-text">jwt-aut</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.filter((item) => item.roles.includes(user?.role)).map(
          (item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                "sidebar-link" + (isActive ? " sidebar-link--active" : "")
              }
            >
              {item.label}
            </NavLink>
          )
        )}
      </nav>

      <div className="sidebar-user">
        <div className="sidebar-avatar">{initials}</div>
        <div className="sidebar-user-meta">
          <span className="sidebar-user-name">{user?.name || user?.username}</span>
          <span className="sidebar-user-role">{user?.role}</span>
        </div>
      </div>

      <button className="sidebar-logout" onClick={handleLogout} type="button">
        Log out
      </button>
    </aside>
  );
}
