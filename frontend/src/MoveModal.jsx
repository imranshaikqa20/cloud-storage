import { useState } from "react";
import api from "./api/axios";

export default function MoveModal({ file, folders, currentFolderId, onClose, onMoved }) {
  const [targetFolder, setTargetFolder] = useState("");
  const [loading, setLoading] = useState(false);

  const moveFile = async () => {
    if (!targetFolder) {
      alert("Please select a folder");
      return;
    }

    try {
      setLoading(true);
      await api.put(`/files/${file.id}/move`, null, {
        params: { targetFolderId: targetFolder }
      });

      onMoved();
      onClose();
    } catch {
      alert("Move failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        {/* Header */}
        <div style={header}>
          <h3 style={title}>📂 Move file</h3>
          <span style={fileName}>{file.name}</span>
        </div>

        {/* Folder Select */}
        <select
          value={targetFolder}
          onChange={e => setTargetFolder(e.target.value)}
          style={select}
        >
          <option value="">Select destination folder</option>
          {folders
            .filter(f => f.id !== currentFolderId)
            .map(f => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
        </select>

        {/* Actions */}
        <div style={btnRow}>
          <button
            onClick={onClose}
            style={secondaryBtn}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            onClick={moveFile}
            disabled={loading}
            style={primaryBtn}
          >
            {loading ? "Moving..." : "Move"}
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
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000
};

const modal = {
  width: "420px",
  padding: "26px",
  borderRadius: "14px",
  background: "rgba(30,41,59,0.97)",
  color: "#f8fafc",
  boxShadow: "0 25px 60px rgba(0,0,0,0.7)",
  fontFamily: "'Inter', system-ui",
  display: "flex",
  flexDirection: "column",
  gap: "16px"
};

/* Header */

const header = {
  textAlign: "center",
  marginBottom: "6px"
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

/* Select */

const select = {
  width: "100%",
  padding: "12px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "8px",
  color: "#e5e7eb",
  fontSize: "14px",
  outline: "none"
};

/* Buttons */

const btnRow = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "10px"
};

const primaryBtn = {
  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  border: "none",
  color: "white",
  padding: "10px 18px",
  borderRadius: "8px",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 6px 20px rgba(59,130,246,0.4)"
};

const secondaryBtn = {
  background: "transparent",
  border: "1px solid #334155",
  color: "#e5e7eb",
  padding: "10px 18px",
  borderRadius: "8px",
  cursor: "pointer"
};
