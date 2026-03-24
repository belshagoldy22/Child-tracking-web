import React, { useContext, useMemo, useState, useEffect } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./VaccinationAddPopup.css";

function VaccinationPopup({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title = "Add Vaccine",
  submitLabel = "Save"
}) {
  const darkMode = useContext(DarkModeContext);

  const initialState = useMemo(
    () => ({
      code: "",
      vaccineName: "",
      description: "",
      duration: "",
      status: "ACTIVE"
    }),
    []
  );

  const [formData, setFormData] = useState(() => ({
    ...initialState,
    ...(initialData ?? {})
  }));

  useEffect(() => {
    if (!isOpen) return;
    setFormData({
      ...initialState,
      ...(initialData ?? {})
    });
  }, [isOpen, initialState, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setFormData(initialState);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
    setFormData(initialState);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleCancel}>
      <div
        className={`popup-content vaccination-popup ${
          darkMode ? "dark-mode" : "light-mode"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="popup-header">
          <h3 className="popup-title">{title}</h3>
          <button className="popup-close" onClick={handleCancel}>
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="popup-form">

          <div className="form-field">
            <label className="form-label">Code</label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. BCG"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">Vaccine Name</label>
            <input
              type="text"
              name="vaccineName"
              value={formData.vaccineName}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. BCG Vaccine"
              required
            />
          </div>

          <div className="form-field form-span-2">
            <label className="form-label">Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. Tuberculosis prevention"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Duration</label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. At Birth"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-input"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>
          </div>

          {/* Actions */}
          <div className="popup-actions">
            <button
              type="button"
              className="popup-btn cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button type="submit" className="popup-btn submit-btn">
              {submitLabel}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default VaccinationPopup;