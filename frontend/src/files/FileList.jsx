import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import ShareModal from "../ShareModal";
import MoveModal from "../MoveModal";
import Breadcrumbs from "./Breadcrumbs";

export default function FileList({ folderId, onFolderNavigate }) {
  const [files, setFiles] = useState([]);
  const [allFolders, setAllFolders] = useState([]);

  const [moveFileObj, setMoveFileObj] = useState(null);
  const [shareFile, setShareFile] = useState(null);
  const [search, setSearch] = useState("");

  const [breadcrumbs, setBreadcrumbs] = useState([{ id: null, name: "Home" }]);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  /* ================= SORT STARRED FILES ================= */

  const sortedFiles = useMemo(() => {
    return [...files].sort((a, b) =>
      a.starred === b.starred ? 0 : a.starred ? -1 : 1
    );
  }, [files]);

  /* ================= LOAD FILES ================= */

  useEffect(() => {
    if (!search.trim()) loadFiles();
    loadBreadcrumbs();
    loadAllFolders();
    // eslint-disable-next-line
  }, [folderId, page]);

  /* ================= SEARCH ================= */

  useEffect(() => {
    const timer = setTimeout(() => {
      search.trim() ? searchFiles() : loadFiles();
    }, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [search]);

  /* ================= BREADCRUMBS ================= */

  const loadBreadcrumbs = async () => {
    if (!folderId) {
      setBreadcrumbs([{ id: null, name: "Home" }]);
      return;
    }
    const res = await api.get(`/folders/${folderId}/breadcrumb`);
    setBreadcrumbs(res.data);
  };

  const navigateFromBreadcrumb = (id) => {
    onFolderNavigate(id);
  };

  /* ================= FILE LOADING ================= */

  const loadFiles = async () => {
    setLoading(true);
    try {
      const res = folderId
        ? await api.get(`/files/folder/${folderId}`, { params: { page, size: 10 } })
        : await api.get("/files/my-drive", { params: { page, size: 10 } });

      setFiles(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
    } catch {
      setFiles([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const searchFiles = async () => {
    setLoading(true);
    try {
      const res = folderId
        ? await api.get("/files/search", { params: { folderId, q: search } })
        : await api.get("/files/search/my-drive", { params: { q: search } });

      setFiles(res.data || []);
      setTotalPages(0);
      setPage(0);
    } catch {
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FOLDERS ================= */

  const loadAllFolders = async () => {
    const res = await api.get("/folders/root");
    const flat = [];
    const flatten = (list) => {
      list.forEach(f => {
        flat.push(f);
        if (f.children) flatten(f.children);
      });
    };
    flatten(res.data);
    setAllFolders(flat);
  };

  const createSubFolder = async () => {
    const name = prompt("Folder name");
    if (!name?.trim()) return;

    const res = await api.post("/folders", {
      name: name.trim(),
      parentId: folderId || null
    });

    onFolderNavigate(res.data.id);
  };

  /* ================= FILE ACTIONS ================= */

  const toggleStar = async (id) => {
    setFiles(prev =>
      prev.map(f => (f.id === id ? { ...f, starred: !f.starred } : f))
    );
    await api.put(`/files/${id}/star`);
  };

  const previewFile = async (file) => {
    const res = await api.get(`/files/download/${file.id}`, { responseType: "blob" });
    window.open(URL.createObjectURL(res.data));
  };

  const downloadFile = async (file) => {
    const res = await api.get(`/files/download/${file.id}`, { responseType: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(res.data);
    a.download = file.name;
    a.click();
  };

  const deleteFile = async (id) => {
    if (!window.confirm("Delete file?")) return;
    await api.delete(`/files/${id}`);
    loadFiles();
  };

  const renameFile = async (file) => {
    const name = prompt("New name", file.name);
    if (!name) return;
    await api.put(`/files/rename/${file.id}`, { name });
    loadFiles();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: "10px" }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} onNavigate={navigateFromBreadcrumb} />

      {/* Actions Row */}
      <div style={topActions}>
        <button onClick={createSubFolder} title="New Folder" style={iconButton}>
          📁
        </button>

        <input
          placeholder="Search files..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchBox}
        />
      </div>

      {/* Header */}
      <div style={listHeader}>
        <div style={{ flex: 4 }}>Name</div>
        <div style={{ flex: 2 }}>Type</div>
        <div style={{ flex: 1 }}>Size</div>
        <div style={{ flex: 3 }}>Actions</div>
      </div>

      {/* Files */}
      {sortedFiles.length === 0 ? (
        <p>No files</p>
      ) : (
        sortedFiles.map(f => (
          <div key={f.id} style={row}>
            <div style={nameCell}>
              <button onClick={() => toggleStar(f.id)} style={starBtn}>
                {f.starred ? "⭐" : "☆"}
              </button>
              📄 {f.name}
            </div>
            <div style={{ flex: 2 }}>{f.contentType}</div>
            <div style={{ flex: 1 }}>{Math.round(f.size / 1024)} KB</div>
            <div style={actions}>
              <button onClick={() => previewFile(f)}>👁</button>
              <button onClick={() => downloadFile(f)}>⬇</button>
              <button onClick={() => renameFile(f)}>✏</button>
              <button onClick={() => setMoveFileObj(f)}>📂</button>
              <button onClick={() => setShareFile(f)}>🔗</button>
              <button onClick={() => deleteFile(f.id)} style={{ color: "red" }}>
                🗑
              </button>
            </div>
          </div>
        ))
      )}

      {/* Pagination */}
      {search.trim() === "" && totalPages > 1 && (
        <div style={pagination}>
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            ⬅ Prev
          </button>
          <span>Page {page + 1} of {totalPages}</span>
          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next ➡
          </button>
        </div>
      )}

      {/* Modals */}
      {moveFileObj && (
        <MoveModal
          file={moveFileObj}
          folders={allFolders}
          currentFolderId={folderId}
          onClose={() => setMoveFileObj(null)}
          onMoved={loadFiles}
        />
      )}

      {shareFile && (
        <ShareModal file={shareFile} onClose={() => setShareFile(null)} />
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const topActions = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "12px"
};

/* 🔥 Bigger folder button */
const iconButton = {
  width: "44px",
  height: "44px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  background: "#fff",
  cursor: "pointer",
  fontSize: "20px"
};

/* 🔥 Bigger search box */
const searchBox = {
  padding: "10px 12px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "15px"
};

const listHeader = {
  display: "flex",
  background: "#f1f5f9",
  padding: "12px",
  fontWeight: "600",
  borderRadius: "6px"
};

const row = {
  display: "flex",
  padding: "12px",
  borderBottom: "1px solid #e5e7eb"
};

const nameCell = {
  flex: 4,
  display: "flex",
  gap: "8px",
  alignItems: "center"
};

const actions = {
  flex: 3,
  display: "flex",
  gap: "8px"
};

const starBtn = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "16px"
};

const pagination = {
  marginTop: "14px",
  display: "flex",
  justifyContent: "center",
  gap: "14px",
  alignItems: "center"
};
