import { useState } from "react";
import ShareModal from "./ShareModal";

export default function FileRow({ file, onRename, onDelete, onDownload, onMove }) {
  const [showShare, setShowShare] = useState(false);

  return (
    <>
      <tr>
        <td>{file.name}</td>
        <td>{file.contentType}</td>
        <td>{Math.round(file.size / 1024)} KB</td>
        <td>
          <button onClick={() => onRename(file)}>✏ Rename</button>
          <button onClick={() => onMove(file)}>📂 Move</button>
          <button onClick={() => onDownload(file)}>⬇</button>
          <button onClick={() => setShowShare(true)}>🔗 Share</button>
          <button onClick={() => onDelete(file.id)}>🗑</button>
        </td>
      </tr>

      {showShare && (
        <ShareModal
          file={file}
          onClose={() => setShowShare(false)}
        />
      )}
    </>
  );
}
