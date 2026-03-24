import React, { useContext } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./DeleteCheckupPopup.css";

function DeleteCheckupPopup({ isOpen, onClose, onDelete, checkupDate, checkupReason }) {
  const darkMode = useContext(DarkModeContext);

  const handleDelete = () => {
    onDelete?.();
    onClose?.();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className={`popup-content delete-checkup-popup ${darkMode ? "dark-mode" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h2 className="popup-title">Delete Checkup</h2>
          <button className="popup-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="popup-body">
          <div className="delete-message">
            <p>Are you sure you want to delete this checkup record?</p>
            {(checkupDate || checkupReason) && (
              <p className="checkup-info">
                {checkupDate && <span>Date: {checkupDate}</span>}
                {checkupDate && checkupReason && " · "}
                {checkupReason && <span>{checkupReason}</span>}
              </p>
            )}
            <p className="warning-text">This action cannot be undone.</p>
          </div>

          <div className="popup-actions">
            <button type="button" className="popup-cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="popup-delete-btn" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeleteCheckupPopup;
