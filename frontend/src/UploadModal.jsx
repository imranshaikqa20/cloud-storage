import { useState } from "react";
import api from "./api/axios";

export default function UploadModal({ folder, onClose, onUploaded }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const upload = async () => {
    if (!folder || !folder.id) {
      alert("Please select a folder before uploading");
      return;
    }

    if (!file) {
      alert("Select a file");
      return;
    }

    const fd = new FormData();
    fd.append("file", file);

    try {
      setUploading(true);
      setProgress(0);

      await api.post(`/files/upload/${folder.id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => {
          if (!e.total) return;
          setProgress(Math.round((e.loaded * 100) / e.total));
        }
      });

      onUploaded();
      onClose();
    } catch (err) {
      console.error("UPLOAD ERROR:", err.response || err);
      alert("❌ Upload failed");
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        {/* Header */}
        <div style={header}>
          <h3 style={title}>⬆ Upload File</h3>
          <p style={subText}>
            Uploading to <b>{folder?.name || "Unknown Folder"}</b>
          </p>
        </div>

        {/* File Input */}
        <label style={fileBox}>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            disabled={uploading}
            style={{ display: "none" }}
          />
          <span style={fileText}>
            {file ? file.name : "Click to choose a file"}
          </span>
        </label>

        {/* Progress */}
        {uploading && (
          <div style={progressSection}>
            <div style={progressWrapper}>
              <div style={{ ...progressBar, width: `${progress}%` }} />
            </div>
            <span style={progressText}>{progress}%</span>
          </div>
        )}

        {/* Actions */}
        <div style={actions}>
          <button onClick={onClose} disabled={uploading} style={cancelBtn}>
            Cancel
          </button>

          <button
            onClick={upload}
            style={uploadBtn}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload"}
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
  width: "380px",
  padding: "26px",
  borderRadius: "14px",
  background: "rgba(30,41,59,0.97)",
  color: "#f8fafc",
  boxShadow: "0 25px 60px rgba(0,0,0,0.7)",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  fontFamily: "'Inter', system-ui"
};

const header = {
  textAlign: "center"
};

const title = {
  margin: 0,
  fontSize: "20px",
  fontWeight: 600
};

const subText = {
  marginTop: "6px",
  fontSize: "13px",
  color: "#94a3b8"
};

/* File Input Box */

const fileBox = {
  border: "2px dashed #334155",
  borderRadius: "10px",
  padding: "18px",
  textAlign: "center",
  cursor: "pointer",
  background: "#020617",
  transition: "border 0.2s ease"
};

const fileText = {
  fontSize: "14px",
  color: "#e5e7eb"
};

/* Progress */

const progressSection = {
  display: "flex",
  flexDirection: "column",
  gap: "6px"
};

const progressWrapper = {
  background: "#1e293b",
  borderRadius: "6px",
  height: "10px",
  overflow: "hidden"
};

const progressBar = {
  height: "100%",
  background: "linear-gradient(90deg, #3b82f6, #2563eb)",
  transition: "width 0.25s ease"
};

const progressText = {
  fontSize: "12px",
  textAlign: "right",
  color: "#93c5fd"
};

/* Actions */

const actions = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "8px"
};

const cancelBtn = {
  background: "transparent",
  border: "1px solid #334155",
  color: "#e5e7eb",
  padding: "8px 16px",
  borderRadius: "8px",
  cursor: "pointer"
};

const uploadBtn = {
  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  border: "none",
  color: "white",
  padding: "8px 18px",
  borderRadius: "8px",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 6px 20px rgba(59,130,246,0.4)"
};
