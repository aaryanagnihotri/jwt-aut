// src/pages/Compose.jsx
import React, { useState } from "react";

export default function Compose() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    setTo("");
    setSubject("");
    setBody("");
  };

  return (
    <div className="page">
      <h1 className="page-title">Compose</h1>
      <p className="page-subtitle">Draft a message. This demo doesn't send anything.</p>

      <form className="compose-form" onSubmit={handleSubmit}>
        <label className="auth-label" htmlFor="to">To</label>
        <input
          id="to"
          className="auth-input"
          type="text"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          required
        />

        <label className="auth-label" htmlFor="subject">Subject</label>
        <input
          id="subject"
          className="auth-input"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <label className="auth-label" htmlFor="body">Message</label>
        <textarea
          id="body"
          className="auth-input compose-body"
          rows={8}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />

        <button className="auth-submit" type="submit">
          Send
        </button>
        {sent && <div className="compose-sent">Sent (demo only).</div>}
      </form>
    </div>
  );
}
