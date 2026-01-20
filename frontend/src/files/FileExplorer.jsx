import { useEffect, useState } from "react";
import api from "../api/axios";
import Breadcrumbs from "./Breadcrumbs";

export default function FileExplorer() {

  const [currentFolderId, setCurrentFolderId] = useState(null);
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [breadcrumbs, setBreadcrumbs] = useState([]);

  /* =====================================================
                     INITIAL LOAD
     ===================================================== */

  useEffect(() => {
    loadRoot();
  }, []);

  const loadRoot = async () => {
    setCurrentFolderId(null);
    await loadFolders(null);
    await loadFiles(null);
    setBreadcrumbs([{ id: null, name: "Home" }]);
  };

  /* =====================================================
                     LOADERS
     ===================================================== */

  const loadFolders = async (folderId) => {
    const res = await api.get("/folders/root", {
      params: folderId ? { parentId: folderId } : {}
    });
    setFolders(res.data);
  };

  const loadFiles = async (folderId) => {
    const res = await api.get("/files", {
      params: { folderId }
    });
    setFiles(res.data);
  };

  const loadBreadcrumbs = async (folderId) => {
    if (!folderId) {
      setBreadcrumbs([{ id: null, name: "Home" }]);
      return;
    }

    const res = await api.get(`/folders/${folderId}/breadcrumb`);
    setBreadcrumbs(res.data);
  };

  /* =====================================================
                     NAVIGATION
     ===================================================== */

  const openFolder = async (folder) => {
    setCurrentFolderId(folder.id);
    await loadFolders(folder.id);
    await loadFiles(folder.id);
    await loadBreadcrumbs(folder.id);
  };

  const navigateFromBreadcrumb = async (folderId) => {
    setCurrentFolderId(folderId);
    await loadFolders(folderId);
    await loadFiles(folderId);
    await loadBreadcrumbs(folderId);
  };

  /* =====================================================
                     RENDER
     ===================================================== */

  return (
    <div style={{ padding: "16px" }}>

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={breadcrumbs}
        onNavigate={navigateFromBreadcrumb}
      />

      {/* Folders */}
      <h4>Folders</h4>
      {folders.length === 0 && <p>No folders</p>}

      <div style={styles.grid}>
        {folders.map(folder => (
          <div
            key={folder.id}
            style={styles.folder}
            onClick={() => openFolder(folder)}
          >
            📁 {folder.name}
          </div>
        ))}
      </div>

      {/* Files */}
      <h4 style={{ marginTop: "20px" }}>Files</h4>
      {files.length === 0 && <p>No files</p>}

      <div style={styles.grid}>
        {files.map(file => (
          <div key={file.id} style={styles.file}>
            📄 {file.name}
          </div>
        ))}
      </div>

    </div>
  );
}

/* =====================================================
                     STYLES
   ===================================================== */

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: "12px"
  },
  folder: {
    padding: "10px",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 500,
    background: "#f9fafb"
  },
  file: {
    padding: "10px",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    background: "#ffffff"
  }
};
