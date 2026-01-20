import React from "react";

export default function Breadcrumbs({ items, onNavigate }) {
  if (!items || items.length === 0) return null;

  return (
    <div style={styles.container}>
      {items.map((item, index) => (
        <span key={item.id || "root"}>
          <span
            style={styles.crumb}
            onClick={() => onNavigate(item.id)}
          >
            {item.name}
          </span>

          {index < items.length - 1 && (
            <span style={styles.separator}> / </span>
          )}
        </span>
      ))}
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "12px",
    fontSize: "14px",
    color: "#374151"
  },
  crumb: {
    cursor: "pointer",
    color: "#2563eb",
    fontWeight: 500
  },
  separator: {
    color: "#6b7280"
  }
};
