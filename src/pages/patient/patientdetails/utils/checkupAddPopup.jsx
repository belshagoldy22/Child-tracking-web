import React, { useState, useEffect, useContext } from "react";
import { DarkModeContext } from "../../../../DashboardLayout";
import "./style.css";

const initialFormData = {
  patientId: "",
  checkupDate: "",
  weekOfPregnancy: "",
  fetalHeartRate: "",
  sugarLevel: "",
  bloodPressure: "",
  hemoglobin: "",
  weight: "",
  medicineDetails: "",
  nextCheckupDate: "",
  importantDetails: "",
};

function CheckupPopup({ isOpen, onClose, onSubmit, checkup, defaultPatientId }) {
  const darkMode = useContext(DarkModeContext);
  const isEditMode = !!checkup;
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (isOpen && checkup) {
      setFormData({
        patientId: checkup.patientId ?? "",
        checkupDate: checkup.checkupDate ?? "",
        weekOfPregnancy: checkup.weekOfPregnancy ?? "",
        fetalHeartRate: checkup.fetalHeartRate ?? "",
        sugarLevel: checkup.sugarLevel ?? "",
        bloodPressure: checkup.bloodPressure ?? "",
        hemoglobin: checkup.hemoglobin ?? "",
        weight: checkup.weight ?? "",
        medicineDetails: checkup.medicineDetails ?? "",
        nextCheckupDate: checkup.nextCheckupDate ?? "",
        importantDetails: checkup.importantDetails ?? "",
      });
    } else if (isOpen) {
      setFormData({ ...initialFormData, patientId: defaultPatientId ?? "" });
    }
  }, [isOpen, checkup, defaultPatientId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData(initialFormData);
    onClose();
  };

  const handleCancel = () => {
    setFormData(initialFormData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleCancel}>
      <div 
        className={`popup-content patient-popup checkup-add-popup ${darkMode ? "dark-mode" : "light-mode"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h3 className="popup-title">{isEditMode ? "Edit Checkup" : "Add Checkup"}</h3>
          <button className="popup-close" onClick={handleCancel}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="popup-form checkup-popup-form">
          <div className="checkup-form-grid">
            <div className="form-field">
              <label className="form-label">
                Patient ID <span className="required">*</span>
              </label>
              <input
                type="text"
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter patient ID"
                required
                disabled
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
              <label className="form-label">
                Week of Pregnancy <span className="required">*</span>
              </label>
              <input
                type="number"
                name="weekOfPregnancy"
                value={formData.weekOfPregnancy}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. 29"
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Fetal Heart Rate <span className="required">*</span>
              </label>
              <input
                type="number"
                name="fetalHeartRate"
                value={formData.fetalHeartRate}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. 142"
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Sugar Level <span className="optional">(optional)</span>
              </label>
              <input
                type="number"
                name="sugarLevel"
                value={formData.sugarLevel}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. 98"
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Blood Pressure <span className="optional">(optional)</span>
              </label>
              <input
                type="text"
                name="bloodPressure"
                value={formData.bloodPressure}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. 118/78"
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Hemoglobin <span className="optional">(optional)</span>
              </label>
              <input
                type="number"
                step="0.1"
                name="hemoglobin"
                value={formData.hemoglobin}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. 11.4"
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Weight (kg) <span className="optional">(optional)</span>
              </label>
              <input
                type="number"
                step="0.1"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. 68.5"
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Medicine Details <span className="optional">(optional)</span>
              </label>
              <input
                type="text"
                name="medicineDetails"
                value={formData.medicineDetails}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. Iron"
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Next Checkup Date <span className="optional">(optional)</span>
              </label>
              <input
                type="date"
                name="nextCheckupDate"
                value={formData.nextCheckupDate}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">
              Important Details <span className="optional">(optional)</span>
            </label>
            <textarea
              name="importantDetails"
              value={formData.importantDetails}
              onChange={handleChange}
              className="form-input form-textarea"
              placeholder="e.g. Stable"
              rows={3}
            />
          </div>

          <div className="popup-actions">
            <button type="button" className="popup-btn cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="popup-btn submit-btn">
              {isEditMode ? "Update Checkup" : "Add Checkup"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckupPopup;
