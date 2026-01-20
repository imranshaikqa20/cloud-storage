import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FolderTree from "./folders/FolderTree";
import FileList from "./files/FileList";
import SharedFiles from "./files/SharedFiles";
import StarredFiles from "./files/StarredFiles";
import Trash from "./Trash";
import StorageBar from "./StorageBar";

export default function Dashboard() {
  const navigate = useNavigate();

  /* ================= USER ================= */

  const email = localStorage.getItem("email");
  const username = email ? email.split("@")[0] : "User";

  /* ================= STATE ================= */

  const [currentFolder, setCurrentFolder] = useState(null);
  const [view, setView] = useState("MY_FILES");

  /* ================= ACTIONS ================= */

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const openMyDrive = () => {
    setCurrentFolder(null);
    setView("MY_FILES");
  };

  /* ================= FOLDER NAVIGATION ================= */

  const handleFolderSelect = (folder) => {
    setCurrentFolder(folder);
    setView("MY_FILES");
  };

  const handleFolderNavigateById = (folderId) => {
    if (!folderId) {
      setCurrentFolder(null);
      setView("MY_FILES");
      return;
    }
    setCurrentFolder({ id: folderId });
    setView("MY_FILES");
  };

  /* ================= UI ================= */

  return (
    <div style={layout}>
      {/* =============== TOP BAR =============== */}
      <div style={topBar}>
        <div style={logo}>📁 Cloud Drive</div>

        <div style={topRight}>
          <div style={avatar}>{username.charAt(0).toUpperCase()}</div>
          <span style={usernameStyle}>{username}</span>
          <button onClick={logout} style={logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      <div style={body}>
        {/* =============== LEFT SIDEBAR =============== */}
        <div style={sidebar}>
          <div
            onClick={openMyDrive}
            style={view === "MY_FILES" && !currentFolder ? activeItem : navItem}
          >
            <span style={icon}>📁</span>
            <span>My Drive</span>
          </div>

          <div
            onClick={() => setView("SHARED")}
            style={view === "SHARED" ? activeItem : navItem}
          >
            <span style={icon}>👥</span>
            <span>Shared with me</span>
          </div>

          <div
            onClick={() => setView("STARRED")}
            style={view === "STARRED" ? activeItem : navItem}
          >
            <span style={icon}>⭐</span>
            <span>Starred</span>
          </div>

          <div
            onClick={() => setView("TRASH")}
            style={view === "TRASH" ? activeItem : navItem}
          >
            <span style={icon}>🗑</span>
            <span>Trash</span>
          </div>

          {/* ===== Folder Tree ===== */}
          <div style={folderBox}>
            <FolderTree onSelectFolder={handleFolderSelect} />
          </div>

          {/* ===== STORAGE BAR ===== */}
          <StorageBar />
        </div>

        {/* =============== MAIN CONTENT =============== */}
        <div style={content}>
          {view === "MY_FILES" && !currentFolder && (
            <FileList
              folderId={null}
              onFolderNavigate={handleFolderNavigateById}
            />
          )}

          {view === "MY_FILES" && currentFolder && (
            <FileList
              folderId={currentFolder.id}
              onFolderNavigate={handleFolderNavigateById}
            />
          )}

          {view === "SHARED" && <SharedFiles />}
          {view === "STARRED" && <StarredFiles />}
          {view === "TRASH" && <Trash />}
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const layout = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  background: "#f8fafc"
};

const topBar = {
  height: "60px",
  background: "#ffffff",
  borderBottom: "1px solid #e5e7eb",
  display: "flex",
  alignItems: "center",
  padding: "0 20px"
};

const logo = {
  fontSize: "20px",
  fontWeight: "bold",
  color: "#2563eb"
};

const topRight = {
  marginLeft: "auto",
  display: "flex",
  alignItems: "center",
  gap: "12px"
};

const avatar = {
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  background: "#2563eb",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold"
};

const usernameStyle = {
  fontSize: "14px",
  fontWeight: "600"
};

const logoutBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const body = {
  flex: 1,
  display: "flex"
};

const sidebar = {
  width: "260px",
  background: "#ffffff",
  borderRight: "1px solid #e5e7eb",
  padding: "15px",
  display: "flex",
  flexDirection: "column"
};

/* 🔥 UPDATED FONT SIZE HERE */
const navItem = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "15.5px",
  fontWeight: 500
};

const activeItem = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px",
  borderRadius: "6px",
  background: "#dbeafe",
  color: "#2563eb",
  fontSize: "15.5px",
  fontWeight: 600
};

const icon = {
  width: "22px",
  display: "flex",
  justifyContent: "center"
};

const folderBox = {
  flex: 1,
  overflowY: "auto",
  marginTop: "10px"
};

const content = {
  flex: 1,
  padding: "20px"
};
