import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("email", res.data.email || email);

      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={page}>
      <div style={card}>
        <div style={header}>
          <div style={icon}>☁</div>
          <h2 style={title}>Cloud Storage</h2>
          <p style={subtitle}>Sign in to your account</p>
        </div>

        <div style={form}>
          <input
            style={input}
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={button} onClick={login}>
            Login
          </button>
        </div>

        <p style={footer}>
          Don’t have an account?{" "}
          <span style={link} onClick={() => navigate("/register")}>
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const page = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "radial-gradient(circle at top, #020617, #020617 40%, #0f172a)",
  fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont"
};

const card = {
  width: "380px",
  padding: "36px",
  borderRadius: "14px",
  background: "rgba(30, 41, 59, 0.95)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
  color: "#f8fafc"
};

const header = {
  textAlign: "center",
  marginBottom: "28px"
};

const icon = {
  fontSize: "34px",
  marginBottom: "6px"
};

const title = {
  margin: 0,
  fontSize: "24px",
  fontWeight: 600,
  letterSpacing: "0.3px"
};

const subtitle = {
  marginTop: "6px",
  fontSize: "14px",
  color: "#94a3b8"
};

const form = {
  display: "flex",
  flexDirection: "column",
  gap: "14px"
};

const input = {
  width: "100%",
  padding: "13px 14px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "8px",
  color: "#e5e7eb",
  fontSize: "14px",
  outline: "none",
  transition: "border 0.2s, box-shadow 0.2s"
};

input["::placeholder"] = {
  color: "#64748b"
};

const button = {
  marginTop: "6px",
  padding: "13px",
  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  border: "none",
  borderRadius: "8px",
  color: "white",
  fontSize: "15px",
  fontWeight: 600,
  cursor: "pointer",
  transition: "transform 0.15s ease, box-shadow 0.15s ease",
  boxShadow: "0 6px 20px rgba(59,130,246,0.4)"
};

const footer = {
  marginTop: "22px",
  textAlign: "center",
  fontSize: "14px",
  color: "#94a3b8"
};

const link = {
  color: "#60a5fa",
  cursor: "pointer",
  fontWeight: 500
};
