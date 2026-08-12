// src/pages/Calender.jsx
import React from "react";
import { useSelector } from "react-redux";
import { selectAuth } from "../features/auth/authSlice";

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const TODAY = new Date().getDate();

export default function Calender() {
  const { user } = useSelector(selectAuth);

  return (
    <div className="page">
      <h1 className="page-title">Calendar</h1>
      <p className="page-subtitle">Welcome back, {user?.name || user?.username}.</p>

      <div className="calendar-grid">
        {DAYS.map((day) => (
          <div
            key={day}
            className={"calendar-cell" + (day === TODAY ? " calendar-cell--today" : "")}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}
