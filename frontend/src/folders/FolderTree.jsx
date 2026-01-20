import { useEffect, useState } from "react";
import api from "../api/axios";
import UploadModal from "../UploadModal";

export default function FolderTree({ onSelectFolder }) {
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Right-click context menu
  const [menu, setMenu] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);

  // Upload modal
  const [showUpload, setShowUpload] = useState(false);

  // Highlight active folder
  const [activeId, setActiveId] = useState(null);

  // 🔥 Drag & Drop (folder → folder)
  const [draggedFolderId, setDraggedFolderId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  /* ================= LOAD FOLDERS ================= */

  const loadFolders = async () => {
    try {
      const res = await api.get("/folders/root");
      setFolders(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load folders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFolders();
  }, []);

  /* ================= CREATE ROOT FOLDER ================= */

  const createRootFolder = async () => {
    const name = prompt("Folder name");
    if (!name?.trim()) return;

    await api.post("/folders", {
      name: name.trim(),
      parentId: null
    });

    loadFolders();
  };

  /* ================= CREATE SUBFOLDER ================= */

  const createSubFolder = async () => {
    if (!selectedFolder) return;

    const name = prompt(`New folder inside "${selectedFolder.name}"`);
    if (!name?.trim()) return;

    const res = await api.post("/folders", {
      name: name.trim(),
      parentId: selectedFolder.id
    });

    closeMenu();
    await loadFolders();

    setActiveId(res.data.id);
    onSelectFolder(res.data);
  };

  /* ================= RIGHT CLICK ================= */

  const handleRightClick = (e, folder) => {
    e.preventDefault();
    setSelectedFolder(folder);
    setMenu({ x: e.clientX, y: e.clientY });
  };

  const closeMenu = () => setMenu(null);

  /* ================= RENAME ================= */

  const renameFolder = async () => {
    const name = prompt("New folder name", selectedFolder?.name);
    if (!name?.trim()) return;

    await api.put(`/folders/rename/${selectedFolder.id}`, {
      name: name.trim()
    });

    closeMenu();
    loadFolders();
  };

  /* ================= DELETE ================= */

  const deleteFolder = async () => {
    if (!window.confirm("Delete this folder?")) return;

    await api.delete(`/folders/${selectedFolder.id}`);
    closeMenu();
    loadFolders();
  };

  /* ================= UPLOAD ================= */

  const uploadHere = () => {
    setShowUpload(true);
    closeMenu();
  };

  /* ================= SELECT ================= */

  const selectFolder = (folder) => {
    setActiveId(folder.id);
    onSelectFolder(folder);
  };

  /* ================= DRAG & DROP (FOLDER → FOLDER) ================= */

  const onDragStart = (folderId) => {
    setDraggedFolderId(folderId);
  };

  const onDragOver = (e, folderId) => {
    e.preventDefault();
    if (folderId !== draggedFolderId) {
      setDragOverId(folderId);
    }
  };

  const onDragLeave = () => {
    setDragOverId(null);
  };

  const onDrop = async (targetFolderId) => {
    if (!draggedFolderId || draggedFolderId === targetFolderId) return;

    try {
      await api.put(`/folders/move/${draggedFolderId}`, {
        parentId: targetFolderId
      });

      setDraggedFolderId(null);
      setDragOverId(null);
      loadFolders();
    } catch (err) {
      console.error("Move failed", err);
      alert("Failed to move folder");
    }
  };

  /* ================= RENDER TREE ================= */

  const renderFolders = (list, level = 0) =>
    list.map((f) => (
      <div key={f.id} style={{ marginLeft: level * 14 }}>
        <div
          draggable
          onDragStart={() => onDragStart(f.id)}
          onDragOver={(e) => onDragOver(e, f.id)}
          onDragLeave={onDragLeave}
          onDrop={() => onDrop(f.id)}
          onClick={() => selectFolder(f)}
          onContextMenu={(e) => handleRightClick(e, f)}
          style={{
            ...styles.folder,
            ...(activeId === f.id ? styles.active : {}),
            ...(dragOverId === f.id ? styles.dragOver : {})
          }}
        >
          📁 {f.name}
        </div>

        {f.children && f.children.length > 0 &&
          renderFolders(f.children, level + 1)}
      </div>
    ));

  return (
    <div onClick={closeMenu}>
      <h3>📂 Drive</h3>

      <button style={styles.newBtn} onClick={createRootFolder}>
        + New Folder
      </button>

      {loading ? <p>Loading...</p> : renderFolders(folders)}

      {/* ===== Right-click menu ===== */}
      {menu && selectedFolder && (
        <div
          style={{
            position: "fixed",
            top: menu.y,
            left: menu.x,
            background: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            overflow: "hidden",
            zIndex: 999
          }}
        >
          <div style={styles.menuItem} onClick={uploadHere}>
            ⬆ Upload file
          </div>

          <div style={styles.menuItem} onClick={createSubFolder}>
            📁 New Folder
          </div>

          <div style={styles.menuItem} onClick={renameFolder}>
            ✏ Rename
          </div>

          <div style={styles.menuItem} onClick={deleteFolder}>
            🗑 Delete
          </div>
        </div>
      )}

      {/* ===== Upload Modal ===== */}
      {showUpload && selectedFolder && (
        <UploadModal
          folder={selectedFolder}
          onClose={() => setShowUpload(false)}
          onUploaded={() => {
            setShowUpload(false);
            onSelectFolder(selectedFolder);
          }}
        />
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  folder: {
    padding: "8px 10px",
    cursor: "pointer",
    borderRadius: "6px",
    color: "#374151"
  },
  active: {
    background: "#dbeafe",
    color: "#2563eb",
    fontWeight: "600"
  },
  dragOver: {
    background: "#e0f2fe",
    border: "1px dashed #2563eb"
  },
  newBtn: {
    width: "100%",
    padding: "8px",
    margin: "10px 0",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  menuItem: {
    padding: "10px 14px",
    cursor: "pointer",
    fontSize: "14px",
    borderBottom: "1px solid #eee"
  }
};
