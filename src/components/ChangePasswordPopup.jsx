import React, { useState, useContext } from "react";
import { DarkModeContext } from "../DashboardLayout";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { message } from "antd";
import "./ChangePasswordPopup.css";

function ChangePasswordPopup({ isOpen, onClose, onSave }) {
  const darkMode = useContext(DarkModeContext);

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false
  });

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      message.error("New passwords do not match!");
      return;
    }

    if (formData.newPassword.length < 6) {
      message.error("Password must be at least 6 characters long!");
      return;
    }

    try {
      await onSave(formData);
      resetForm();
      onClose();
    } catch {
      // Keep modal open on error so the user can retry
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div
        className={`popup-content change-password-popup ${darkMode ? "dark-mode" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h2 className="popup-title">Change Password</h2>
          <button className="popup-close" onClick={handleClose}>
            ×
          </button>
        </div>

        <form className="popup-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">Current Password</label>
            <div className="password-input-wrapper">
              <input
                className="form-input"
                type={showPassword.currentPassword ? "text" : "password"}
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                placeholder="Enter current password"
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => togglePasswordVisibility("currentPassword")}
              >
                {showPassword.currentPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">New Password</label>
            <div className="password-input-wrapper">
              <input
                className="form-input"
                type={showPassword.newPassword ? "text" : "password"}
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Enter new password"
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => togglePasswordVisibility("newPassword")}
              >
                {showPassword.newPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Confirm New Password</label>
            <div className="password-input-wrapper">
              <input
                className="form-input"
                type={showPassword.confirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => togglePasswordVisibility("confirmPassword")}
              >
                {showPassword.confirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="popup-actions">
            <button type="button" className="popup-cancel-btn" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="popup-submit-btn">
              Save Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChangePasswordPopup;
