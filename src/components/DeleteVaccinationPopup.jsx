import React, { useContext } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./DeleteVaccinationPopup.css";

function DeleteVaccinationPopup({
  isOpen,
  onClose,
  onDelete,
  vaccineLabel,
  scheduledDate,
}) {
  const darkMode = useContext(DarkModeContext);

  const handleDelete = () => {
    onDelete?.();
    onClose?.();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className={`popup-content delete-vaccination-popup ${darkMode ? "dark-mode" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h2 className="popup-title">Delete Vaccination</h2>
          <button className="popup-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="popup-body">
          <div className="delete-message">
            <p>Are you sure you want to delete this vaccination record?</p>
            {(vaccineLabel || scheduledDate) && (
              <p className="vaccination-info">
                {vaccineLabel && <span>{vaccineLabel}</span>}
                {vaccineLabel && scheduledDate && " · "}
                {scheduledDate && <span>Scheduled: {scheduledDate}</span>}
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

export default DeleteVaccinationPopup;
