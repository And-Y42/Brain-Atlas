import React from "react"
import { useState } from "react"

function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

  const fakeUser = {
    email: "test@example.com",
    password: "password123"
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if(email === fakeUser.email && password === fakeUser.password) {
        alert("Login successful!")
        onLoginSuccess()
    } else {
        alert("Incorrect login. Please try again")
    }
  }
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "white",
          borderRadius: 12,
          padding: "2rem",
          width: 360,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <h2 style={{ margin: 0 }}>Welcome back</h2>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              style={{ display: "block", width: "100%", marginTop: 4, padding: 8, boxSizing: "border-box" }}
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{ display: "block", width: "100%", marginTop: 4, padding: 8, boxSizing: "border-box" }}
            />
          </div>

          <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
            Sign in
          </button>
        </form>

        <button onClick={onClose} style={{ cursor: "pointer" }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default LoginModal