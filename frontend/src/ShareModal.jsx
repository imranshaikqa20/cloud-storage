import { useState } from "react";
import api from "./api/axios";

export default function ShareModal({ file, onClose }) {
  const [permission, setPermission] = useState("VIEW");
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [userRole, setUserRole] = useState("VIEW");
  const [userMessage, setUserMessage] = useState("");

  /* ================= PUBLIC LINK ================= */
  const generateLink = async () => {
    try {
      setLoading(true);
      const res = await api.post(
        `/files/share/${file.id}?permission=${permission}`
      );
      setLink(res.data);
    } catch {
      alert("Failed to create share link");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SHARE WITH USER ================= */
  const shareWithUser = async () => {
    try {
      await api.post(`/files/${file.id}/share-user`, {
        email,
        role: userRole
      });
      setUserMessage(`✅ Shared with ${email}`);
      setEmail("");
    } catch {
      setUserMessage("❌ Failed to share with user");
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        {/* Header */}
        <div style={header}>
          <h3 style={title}>🔗 Share</h3>
          <span style={fileName}>{file.name}</span>
        </div>

        {/* Public Link */}
        <div style={section}>
          <h4 style={sectionTitle}>Public link</h4>

          <div style={row}>
            <select
              value={permission}
              onChange={e => setPermission(e.target.value)}
              style={select}
            >
              <option value="VIEW">View only</option>
              <option value="EDIT">Can edit</option>
            </select>

            <button
              onClick={generateLink}
              disabled={loading}
              style={primaryBtn}
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          {link && (
            <div style={linkBox}>
              <input value={link} readOnly style={input} />
              <button
                onClick={() => navigator.clipboard.writeText(link)}
                style={secondaryBtn}
              >
                Copy
              </button>
            </div>
          )}
        </div>

        {/* Share with User */}
        <div style={section}>
          <h4 style={sectionTitle}>Share with user</h4>

          <input
            type="email"
            placeholder="Enter user email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={input}
          />

          <div style={row}>
            <select
              value={userRole}
              onChange={e => setUserRole(e.target.value)}
              style={select}
            >
              <option value="VIEW">Viewer</option>
              <option value="EDIT">Editor</option>
            </select>

            <button onClick={shareWithUser} style={primaryBtn}>
              Share
            </button>
          </div>

          {userMessage && (
            <p style={message}>{userMessage}</p>
          )}
        </div>

        {/* Footer */}
        <div style={footer}>
          <button onClick={onClose} style={secondaryBtn}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(2,6,23,0.7)",
  backdropFilter: "blur(6px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000
};

const modal = {
  width: "500px",
  padding: "26px",
  borderRadius: "14px",
  background: "rgba(30,41,59,0.97)",
  color: "#f8fafc",
  boxShadow: "0 25px 60px rgba(0,0,0,0.7)",
  fontFamily: "'Inter', system-ui"
};

/* Header */

const header = {
  textAlign: "center",
  marginBottom: "20px"
};

const title = {
  margin: 0,
  fontSize: "20px",
  fontWeight: 600
};

const fileName = {
  fontSize: "13px",
  color: "#94a3b8"
};

/* Sections */

const section = {
  marginBottom: "22px"
};

const sectionTitle = {
  marginBottom: "8px",
  fontSize: "14px",
  fontWeight: 600,
  color: "#e5e7eb"
};

const row = {
  display: "flex",
  gap: "10px",
  marginTop: "8px"
};

/* Inputs */

const input = {
  width: "100%",
  padding: "10px 12px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "8px",
  color: "#e5e7eb",
  fontSize: "14px",
  outline: "none"
};

const select = {
  flex: 1,
  padding: "10px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "8px",
  color: "#e5e7eb"
};

/* Buttons */

const primaryBtn = {
  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 6px 20px rgba(59,130,246,0.4)"
};

const secondaryBtn = {
  background: "transparent",
  border: "1px solid #334155",
  color: "#e5e7eb",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer"
};

/* Link Box */

const linkBox = {
  display: "flex",
  gap: "10px",
  marginTop: "10px"
};

/* Footer */

const footer = {
  display: "flex",
  justifyContent: "flex-end",
  borderTop: "1px solid #334155",
  paddingTop: "14px"
};

/* Message */

const message = {
  marginTop: "8px",
  fontSize: "13px",
  color: "#93c5fd"
};
