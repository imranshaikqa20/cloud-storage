import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function SharedFile() {
  const { token } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    if (token) {
      download();
    }
  }, [token]);

  const download = async () => {
    try {
      const res = await api.get(`/files/public/${token}`, {
        responseType: "blob"
      });

      // Extract filename from headers if available
      const contentDisposition = res.headers["content-disposition"];
      let filename = "downloaded-file";
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+?)"/);
        if (match) filename = match[1];
      }

      setFileName(filename);

      // Create download
      const blob = new Blob([res.data]);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      setLoading(false);
    } catch (err) {
      setError("❌ This share link is invalid, expired, or access is denied.");
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      {loading && <h3>Preparing your file…</h3>}

      {error && (
        <div>
          <h3>{error}</h3>
        </div>
      )}

      {!loading && !error && (
        <div>
          <h3>✅ Download started</h3>
          <p><strong>{fileName}</strong></p>
          <p>If the download did not start automatically, refresh the page.</p>
        </div>
      )}
    </div>
  );
}
