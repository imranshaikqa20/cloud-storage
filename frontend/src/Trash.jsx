import { useEffect, useState } from "react";
import api from "./api/axios";

export default function Trash({ onBack }) {
  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrash();
  }, []);

  const loadTrash = async () => {
    try {
      setLoading(true);

      const [filesRes, foldersRes] = await Promise.all([
        api.get("/files/trash"),
        api.get("/folders/trash")
      ]);

      setFiles(filesRes.data);
      setFolders(foldersRes.data);
    } catch (err) {
      alert("❌ Failed to load trash");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILE ACTIONS ================= */

  const restoreFile = async (id) => {
    try {
      await api.put(`/files/restore/${id}`);
      loadTrash();
    } catch {
      alert("Restore failed");
    }
  };

  const deleteFileForever = async (id) => {
    if (!window.confirm("Delete file permanently?")) return;

    try {
      await api.delete(`/files/delete-forever/${id}`);
      loadTrash();
    } catch {
      alert("Delete failed");
    }
  };

  /* ================= FOLDER ACTIONS ================= */

  const restoreFolder = async (id) => {
    try {
      await api.put(`/folders/restore/${id}`);
      loadTrash();
    } catch {
      alert("Restore failed");
    }
  };

  const deleteFolderForever = async (id) => {
    if (!window.confirm("Delete folder permanently?\n(All files inside will be removed)")) return;

    try {
      await api.delete(`/folders/delete-forever/${id}`);
      loadTrash();
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div style={container}>
      {/* Header */}
      <div style={header}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={onBack} style={backBtn}>⬅ Back</button>
          <h2 style={{ margin: 0 }}>🗑 Trash</h2>
        </div>
      </div>

      {loading ? (
        <p>Loading…</p>
      ) : files.length === 0 && folders.length === 0 ? (
        <div style={emptyBox}>Trash is empty</div>
      ) : (
        <div style={tableWrap}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Name</th>
                <th style={th}>Type</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>

              {/* 📁 FOLDERS */}
              {folders.map(f => (
                <tr key={f.id}>
                  <td style={td}>📁 {f.name}</td>
                  <td style={td}>Folder</td>
                  <td style={td}>
                    <button style={restoreBtn} onClick={() => restoreFolder(f.id)}>
                      ♻ Restore
                    </button>
                    <button style={deleteBtn} onClick={() => deleteFolderForever(f.id)}>
                      ❌ Delete
                    </button>
                  </td>
                </tr>
              ))}

              {/* 📄 FILES */}
              {files.map(f => (
                <tr key={f.id}>
                  <td style={td}>📄 {f.name}</td>
                  <td style={td}>File</td>
                  <td style={td}>
                    <button style={restoreBtn} onClick={() => restoreFile(f.id)}>
                      ♻ Restore
                    </button>
                    <button style={deleteBtn} onClick={() => deleteFileForever(f.id)}>
                      ❌ Delete
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  width: "100%",
  height: "100%",
  background: "#f8fafc",
  padding: "20px"
};

const header = {
  marginBottom: "20px",
  borderBottom: "1px solid #e5e7eb",
  paddingBottom: "10px"
};

const backBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "6px 14px",
  borderRadius: "6px",
  cursor: "pointer"
};

const tableWrap = {
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  overflow: "hidden"
};

const table = {
  width: "100%",
  borderCollapse: "collapse"
};

const th = {
  padding: "12px",
  background: "#f1f5f9",
  borderBottom: "1px solid #e5e7eb",
  textAlign: "left",
  fontWeight: "600"
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #e5e7eb"
};

const restoreBtn = {
  background: "#16a34a",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  marginRight: "8px",
  cursor: "pointer"
};

const deleteBtn = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};

const emptyBox = {
  marginTop: "80px",
  textAlign: "center",
  color: "#6b7280",
  fontSize: "16px"
};
