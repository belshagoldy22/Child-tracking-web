import React, { useContext, useMemo, useState, useEffect } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./ChildCheckupPopup.css";

function ChildCheckupPopup({
  isOpen,
  onClose,
  onSubmit,
  childId,
  initialData,
  
  title = "Add Child Checkup",
  submitLabel = "Add Checkup"
}) {
  const darkMode = useContext(DarkModeContext);

  const initialState = useMemo(
    () => ({
      childId: childId ?? "",
      checkupDate: "",
      weight: "",
      height: "",
      temperature: "",
      heartRate: "",
      checkupReason: "",
      medicineDetails: "",
      nextCheckupDate: "",
      importantDetails: ""
    }),
    [childId]
  );

  const [formData, setFormData] = useState(() => ({
    ...initialState,
    ...(initialData ?? {})
  }));

  useEffect(() => {
    if (!isOpen) return;
  
    setFormData({
      ...initialState,
      ...(initialData ?? {}),
      childId: initialData?.uuid ?? childId ?? ""
    });
  }, [isOpen, initialState, initialData, childId]);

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

    onSubmit?.({
      ...formData,
      childId: childId ?? formData.childId
    });

    setFormData(initialState);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleCancel}>
      <div
        className={`popup-content child-checkup-popup ${
          darkMode ? "dark-mode" : "light-mode"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h3 className="popup-title">{title}</h3>
          <button className="popup-close" onClick={handleCancel}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="popup-form">
          <div className="form-field">
            <label className="form-label">Child ID</label>
            <input
              type="text"
              name="childId"
              value={formData.childId}
              onChange={handleChange}
              className="form-input"
              placeholder="Child ID"
              disabled={childId != null}
            />
          </div>

          <div className="form-field">
            <label className="form-label">
              Checkup Date <span className="required">*</span>
            </label>
            <input
              type="date"
              name="checkupDate"
              value={formData.checkupDate}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. 12.5"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Height (cm)</label>
            <input
              type="number"
              step="0.1"
              name="height"
              value={formData.height}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. 90.2"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Temperature (°C)</label>
            <input
              type="number"
              step="0.1"
              name="temperature"
              value={formData.temperature}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. 36.7"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Heart Rate (bpm)</label>
            <input
              type="number"
              step="1"
              name="heartRate"
              value={formData.heartRate}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. 98"
            />
          </div>

          <div className="form-field form-span-2">
            <label className="form-label">Checkup Reason</label>
            <input
              type="text"
              name="checkupReason"
              value={formData.checkupReason}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. Routine checkup"
            />
          </div>

          <div className="form-field form-span-2">
            <label className="form-label">Medicine Details</label>
            <input
              type="text"
              name="medicineDetails"
              value={formData.medicineDetails}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. Vitamin drops prescribed"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Next Checkup Date</label>
            <input
              type="date"
              name="nextCheckupDate"
              value={formData.nextCheckupDate}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-field form-span-2">
            <label className="form-label">Important Details</label>
            <textarea
              name="importantDetails"
              value={formData.importantDetails}
              onChange={handleChange}
              className="form-input form-textarea"
              placeholder="e.g. Child is healthy and active"
            />
          </div>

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

export default ChildCheckupPopup;

