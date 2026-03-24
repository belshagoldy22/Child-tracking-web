import React, { useState, useContext } from "react";
import { DarkModeContext } from "../DashboardLayout";
import { usePatientDropdown } from "../store/hooks/patient-hook";
import "./ChildAddPopup.css";

function ChildAddPopup({ isOpen, onClose, onAdd }) {
  const darkMode = useContext(DarkModeContext);
  const { data: motherOptions = [] } = usePatientDropdown();
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    dateOfBirth: "",
    bloodGroup: "",
    patientId: "",
    motherName: "",
    deliveryMode: "",
    gestationWeeks: "",
    gravida: "",
    diagnosis: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMotherSelect = (e) => {
    const patientId = e.target.value;
    const selected = motherOptions.find(
      (p) => (p.patientId ?? p.id?.toString()) === patientId
    );
    setFormData(prev => ({
      ...prev,
      patientId: patientId || "",
      motherName: selected?.name ?? prev.motherName,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      name: "",
      gender: "",
      dateOfBirth: "",
      bloodGroup: "",
      patientId: "",
      motherName: "",
      deliveryMode: "",
      gestationWeeks: "",
      gravida: "",
      diagnosis: ""
    });
    onClose();
  };

  const handleCancel = () => {
    setFormData({
      name: "",
      gender: "",
      dateOfBirth: "",
      bloodGroup: "",
      patientId: "",
      motherName: "",
      deliveryMode: "",
      gestationWeeks: "",
      gravida: "",
      diagnosis: ""
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleCancel}>
      <div 
        className={`popup-content child-add-popup ${darkMode ? "dark-mode" : "light-mode"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h3 className="popup-title">Add Child</h3>
          <button className="popup-close" onClick={handleCancel}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="popup-form">
          <div className="form-field">
            <label className="form-label">
              Name <span className="required">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter name"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">
              Gender
            </label>
            <input
              type="text"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter gender"
            />
          </div>

          <div className="form-field">
            <label className="form-label">
              D.O.B
            </label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-field">
            <label className="form-label">
              Blood Group
            </label>
            <input
              type="text"
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter blood group"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Mother</label>
            <select
              name="patientId"
              value={formData.patientId}
              onChange={handleMotherSelect}
              className="form-input"
            >
              <option value="">Select mother</option>
              {motherOptions.map((p) => {
                const id = p.patientId ?? p.id?.toString();
                return (
                  <option key={id} value={id}>
                    {id} - {p.name ?? ""}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">Mother Name</label>
            <input
              type="text"
              name="motherName"
              value={formData.motherName}
              readOnly
              disabled
              className="form-input"
              placeholder="Select mother above"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Delivery Mode</label>
            <input
              type="text"
              name="deliveryMode"
              value={formData.deliveryMode}
              onChange={handleChange}
              className="form-input"
              placeholder="Normal / C-Section"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Gestation Weeks</label>
            <input
              type="text"
              name="gestationWeeks"
              value={formData.gestationWeeks}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter gestation weeks"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Gravida</label>
            <input
              type="text"
              name="gravida"
              value={formData.gravida}
              onChange={handleChange}
              className="form-input"
              placeholder="GxPy (e.g., G2P1)"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Diagnosis</label>
            <input
              type="text"
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter diagnosis"
            />
          </div>

          <div className="popup-actions">
            <button type="button" className="popup-btn cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="popup-btn submit-btn">
              Add Child
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChildAddPopup;
