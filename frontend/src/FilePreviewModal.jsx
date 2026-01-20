export default function FilePreviewModal({ file, onClose }) {
  const previewUrl = `${import.meta.env.VITE_API_URL}/files/preview/${file.id}`;

  return (
    <div style={overlay}>
      <div style={modal}>
        <button onClick={onClose} style={close}>✖</button>

        {file.contentType.startsWith("image/") && (
          <img src={previewUrl} style={img} />
        )}

        {file.contentType === "application/pdf" && (
          <iframe src={previewUrl} style={iframe} />
        )}
      </div>
    </div>
  );
}
