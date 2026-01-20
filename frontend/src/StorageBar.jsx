import { useEffect, useState } from "react";
import api from "./api/axios";

export default function StorageBar() {

  const [usedBytes, setUsedBytes] = useState(0);
  const totalBytes = 15 * 1024 * 1024 * 1024; // 15 GB

  const percent = Math.min((usedBytes / totalBytes) * 100, 100);

  useEffect(() => {
    loadUsage();
  }, []);

  const loadUsage = async () => {
    try {
      // ✅ CORRECT ENDPOINT
      const res = await api.get("/files/storage/usage");

      console.log("Storage API response:", res.data);

      // ✅ EXACT JSON KEY FROM BACKEND
      setUsedBytes(res.data.usedBytes);

    } catch (err) {
      console.error("Failed to load storage usage", err);
    }
  };

  return (
    <div style={container}>
      <div style={label}>
        Storage {(usedBytes / 1024 / 1024).toFixed(1)} MB of 15 GB
      </div>

      <div style={barBg}>
        <div
          style={{
            ...barFill,
            width: `${percent}%`
          }}
        />
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  marginTop: "15px"
};

const label = {
  fontSize: "12px",
  marginBottom: "6px",
  color: "#374151"
};

const barBg = {
  width: "100%",
  height: "8px",
  background: "#e5e7eb",
  borderRadius: "6px",
  overflow: "hidden"
};

const barFill = {
  height: "100%",
  background: "#2563eb",
  transition: "width 0.3s"
};
