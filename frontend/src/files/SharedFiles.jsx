import { useEffect, useState } from "react";
import api from "../api/axios";

export default function SharedFiles() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSharedFiles();
  }, []);

  /* ================= LOAD SHARED FILES ================= */

  const loadSharedFiles = async () => {
    try {
      const res = await api.get("/files/shared");
      setFiles(res.data);
    } catch (err) {
      console.error("Load shared files error:", err);
      alert("❌ Failed to load shared files");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DOWNLOAD ================= */

  const downloadFile = async (file) => {
    try {
      const res = await api.get(`/files/download/${file.id}`, {
        responseType: "blob"
      });

      const blob = new Blob([res.data]);
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download error:", err);
      alert("❌ You don’t have permission to download this file");
    }
  };

  /* ================= REMOVE FROM MY DRIVE =================
     IMPORTANT:
     - This MUST NOT permanently delete the file
     - It only removes YOUR access
  ========================================================== */

  const removeFromMyDrive = async (fileId) => {
    if (!window.confirm("Remove this file from your drive?")) return;

    try {
      await api.put(`/files/remove-shared/${fileId}`);

      // 🔥 Immediate UI update (no refetch delay)
      setFiles(prev => prev.filter(f => f.id !== fileId));
    } catch (err) {
      console.error(
        "Remove shared file error:",
        err.response?.data || err.message
      );
      alert("❌ Failed to remove file from your drive");
    }
  };

  /* ================= UI ================= */

  if (loading) {
    return <p style={{ color: "#6b7280" }}>Loading shared files…</p>;
  }

  return (
    <div style={container}>
      <h2 style={title}>👥 Shared with me</h2>

      {files.length === 0 ? (
        <div style={emptyBox}>No files shared with you</div>
      ) : (
        <div style={tableWrap}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Name</th>
                <th style={th}>Type</th>
                <th style={th}>Size</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {files.map((f) => (
                <tr key={f.id} style={row}>
                  <td style={td}>📄 {f.name}</td>
                  <td style={td}>{f.contentType}</td>
                  <td style={td}>{Math.round(f.size / 1024)} KB</td>
                  <td style={td}>
                    <button
                      onClick={() => downloadFile(f)}
                      style={downloadBtn}
                    >
                      ⬇ Download
                    </button>

                    <button
                      onClick={() => removeFromMyDrive(f.id)}
                      style={removeBtn}
                    >
                      🗑 Remove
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
  padding: "10px"
};

const title = {
  fontSize: "20px",
  marginBottom: "10px"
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
  padding: "10px",
  background: "#f1f5f9",
  textAlign: "left"
};

const row = {
  borderBottom: "1px solid #e5e7eb"
};

const td = {
  padding: "10px"
};

const downloadBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  marginRight: "8px",
  cursor: "pointer"
};

const removeBtn = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};

const emptyBox = {
  marginTop: "50px",
  textAlign: "center",
  color: "#6b7280"
};
