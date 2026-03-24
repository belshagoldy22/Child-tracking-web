import React, { useContext } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./DeletePopup.css";

function DeletePopup({
  isOpen,
  onClose,
  onDelete,
  title = "Delete",
  name,
  message = "Are you sure you want to delete this item?"
}) {
  const darkMode = useContext(DarkModeContext);

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className={`popup-content ${darkMode ? "dark-mode" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h2 className="popup-title">{title}</h2>
          <button className="popup-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="popup-body">
          <div className="delete-message">
            <p>{message}</p>

            {name && <p className="medicine-name">{name}</p>}

            <p className="warning-text">
              This action cannot be undone.
            </p>
          </div>

          <div className="popup-actions">
            <button
              type="button"
              className="popup-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="button"
              className="popup-delete-btn"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeletePopup;