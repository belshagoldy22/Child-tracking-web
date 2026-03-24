import React, { useState, useContext } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./AddMedicinePopup.css";

function AddMedicinePopup({ isOpen, onClose, onAdd, week }) {
  const darkMode = useContext(DarkModeContext);

  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    frequency: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      dosage: "",
      frequency: ""
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.dosage.trim() || !formData.frequency.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    onAdd({
      name: formData.name.trim(),
      dosage: formData.dosage.trim(),
      frequency: formData.frequency.trim()
    });
    resetForm();
    onClose();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div
        className={`popup-content ${darkMode ? "dark-mode" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h2 className="popup-title">Add Medicine - Week {week}</h2>
          <button className="popup-close" onClick={handleClose}>
            ×
          </button>
        </div>

        <form className="popup-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">Medicine Name</label>
            <input
              className="form-input"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter medicine name"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">Dosage</label>
            <input
              className="form-input"
              type="text"
              name="dosage"
              value={formData.dosage}
              onChange={handleChange}
              placeholder="e.g., 400mg, 1 tablet"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">Frequency</label>
            <input
              className="form-input"
              type="text"
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              placeholder="e.g., Once daily, Twice daily"
              required
            />
          </div>

          <div className="popup-actions">
            <button type="button" className="popup-cancel-btn" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="popup-submit-btn">
              Add Medicine
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMedicinePopup;
