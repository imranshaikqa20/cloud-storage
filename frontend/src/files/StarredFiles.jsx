import { useEffect, useState } from "react";
import api from "../api/axios";

export default function StarredFiles() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStarred();
  }, []);

  /* ================= LOAD STARRED FILES ================= */

  const loadStarred = async () => {
    try {
      const res = await api.get("/files/starred");
      setFiles(res.data);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to load starred files");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UNSTAR FILE ================= */

  const unstarFile = async (fileId) => {
    // Optimistic UI: remove immediately
    const backup = files;
    setFiles(prev => prev.filter(f => f.id !== fileId));

    try {
      // same endpoint toggles star
      await api.put(`/files/${fileId}/star`);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to unstar file");
      setFiles(backup); // rollback
    }
  };

  /* ================= UI ================= */

  if (loading) {
    return <p style={{ color: "#6b7280" }}>Loading starred files…</p>;
  }

  return (
    <div style={container}>
      <h2 style={title}>⭐ Starred</h2>

      {files.length === 0 ? (
        <div style={empty}>No starred files</div>
      ) : (
        <div style={list}>
          {files.map((f) => (
            <div key={f.id} style={row}>
              <div style={name}>
                ⭐ 📄 {f.name}
              </div>

              <button
                onClick={() => unstarFile(f.id)}
                style={unstarBtn}
                title="Remove star"
              >
                ☆
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  background: "#ffffff",
  padding: "16px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
};

const title = {
  fontSize: "20px",
  fontWeight: "600",
  marginBottom: "14px",
  color: "#111827"
};

const list = {
  display: "flex",
  flexDirection: "column"
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px",
  borderBottom: "1px solid #e5e7eb"
};

const name = {
  fontSize: "14px",
  color: "#111827"
};

const unstarBtn = {
  background: "none",
  border: "none",
  fontSize: "18px",
  cursor: "pointer",
  color: "#f59e0b"
};

const empty = {
  marginTop: "40px",
  textAlign: "center",
  color: "#6b7280"
};
