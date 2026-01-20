import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/auth/register", {
        name,
        email,
        password
      });

      alert("Registration successful");
      navigate("/");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={title}>☁ Create Account</h2>
        <p style={subtitle}>Join Cloud Storage</p>

        <form onSubmit={handleRegister}>
          <input
            style={input}
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            style={input}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            style={input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" style={button}>
            Create Account
          </button>
        </form>

        <p style={footer}>
          Already have an account?{" "}
          <span style={link} onClick={() => navigate("/")}>
            Login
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
  background: "linear-gradient(135deg, #020617, #0f172a)"
};

const card = {
  width: "380px",
  padding: "35px",
  borderRadius: "12px",
  background: "rgba(30, 41, 59, 0.95)",
  boxShadow: "0 0 40px rgba(0,0,0,0.8)",
  color: "white",
  textAlign: "center"
};

const title = {
  marginBottom: "5px",
  fontSize: "26px"
};

const subtitle = {
  marginBottom: "25px",
  color: "#94a3b8",
  fontSize: "14px"
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "6px",
  color: "white",
  fontSize: "14px"
};

const button = {
  width: "100%",
  padding: "12px",
  background: "#22c55e",
  border: "none",
  borderRadius: "6px",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "10px"
};

const footer = {
  marginTop: "15px",
  fontSize: "14px",
  color: "#94a3b8"
};

const link = {
  color: "#60a5fa",
  cursor: "pointer"
};
