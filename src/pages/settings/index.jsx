import React, { useState, useContext, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { DarkModeContext } from "../../DashboardLayout";
import ChangePasswordPopup from "../../components/ChangePasswordPopup";
import { useProfileDetails, useUpdateProfile, useChangePassword } from "../../store/hooks/profile-hooks";
import { message } from "antd";
import "./style.css";

export default function Settings() {
  const darkMode = useContext(DarkModeContext);
  const { data, isLoading, isError } = useProfileDetails();
  const { mutateAsync: updateProfile, isPending: isUpdating } = useUpdateProfile();
  const { mutateAsync: changePassword, isPending: isChangingPassword } = useChangePassword();

  const profile = data?.data || {};

  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [vaccinationAlerts, setVaccinationAlerts] = useState(true);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (profile) {
      setName(profile.userName || "");
      setContact(profile.contact || "");
      setEmail(profile.email || "");
      setAddress(profile.address || "");
    }
  }, [profile]);

  const [showPasswordPopup, setShowPasswordPopup] = useState(false);

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSaveProfile = async () => {
    if (email && !isValidEmail(email)) {
      message.error("Please enter a valid email address");
      return;
    }

    try {
      const payload = {
        userName: name,
        contact,
        email,
        address,
      };

      const response = await updateProfile(payload);

      if (response?.statusCode === 200) {
        message.success(
          typeof response.data === "string" ? response.data : response.message
        );
      } else {
        const errorMsg =
          typeof response?.data === "string"
            ? response.data
            : response?.message || "Failed to update profile";
        message.error(errorMsg);
      }
    } catch (error) {
      const errorMessages =
        error?.data?.errorMessages || error?.errorMessages;

      if (errorMessages && typeof errorMessages === "object") {
        const errorMsg = Object.values(errorMessages).flat().join(", ");
        message.error(errorMsg);
      } else {
        const errorMsg =
          typeof error?.data === "string"
            ? error.data
            : error?.data?.message ||
              error?.message ||
              "Failed to update profile";
        message.error(errorMsg);
      }
    }
  };

  const handleChangePassword = async (passwordData) => {
    try {
      const response = await changePassword(passwordData);

      if (response?.statusCode === 200 || response?.message) {
        message.success(response.message);
      } else {
        const errorMsg =
          typeof response?.data === "string"
            ? response.data
            : response?.message || "Failed to change password";
        message.error(errorMsg);
        throw new Error(errorMsg);
      }
    } catch (error) {
      const errorMessages =
        error?.data?.errorMessages || error?.errorMessages;

      if (errorMessages && typeof errorMessages === "object") {
        const errorMsg = Object.values(errorMessages).flat().join(", ");
        message.error(errorMsg);
      } else if (error?.data || error?.message !== undefined) {
        const errorMsg =
          typeof error?.data === "string"
            ? error.data
            : error?.data?.message ||
              error?.message ||
              "Failed to change password";
        message.error(errorMsg);
      }
      throw error;
    }
  };

  return (
    <div className={`settings-page ${darkMode ? "dark-mode" : "light-mode"}`}>
      <div className="settings-container">
        {/* LEFT SIDE - PROFILE */}
        <div className="settings-card">
          <h2 className="settings-card-title">Profile Details</h2>

          {isLoading && <p>Loading profile...</p>}
          {isError && <p>Failed to load profile.</p>}

          <label className="settings-label">Name</label>
          <input
            className="settings-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="settings-label">Contact</label>
          <input
            className="settings-input"
            type="number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />

          <label className="settings-label">Email</label>
          <input
            className="settings-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="settings-label">Address</label>
          <input
            className="settings-input"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button
            className="settings-save-btn"
            onClick={handleSaveProfile}
            disabled={isUpdating}
          >
            {isUpdating ? "Saving..." : "Save Changes"}
          </button>

          <button
            className="settings-change-password-btn"
            onClick={() => setShowPasswordPopup(true)}
          >
            Change Password →
          </button>
        </div>

        {/* RIGHT SIDE - NOTIFICATIONS */}
        {/* <div className="settings-card">
          <h2 className="settings-card-title">Notifications</h2>

          <div className="settings-toggle-row">
            <span className="toggle-label">Receive Email Notifications</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={emailNotif}
                onChange={() => setEmailNotif(!emailNotif)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="settings-toggle-row">
            <span className="toggle-label">Receive SMS Alerts</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={smsNotif}
                onChange={() => setSmsNotif(!smsNotif)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="settings-toggle-row">
            <span className="toggle-label">Enable Push Notifications</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={pushNotif}
                onChange={() => setPushNotif(!pushNotif)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="settings-toggle-row">
            <span className="toggle-label">Vaccination Alerts</span>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={vaccinationAlerts}
                onChange={() => setVaccinationAlerts(!vaccinationAlerts)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div> */}
      </div>

      <ChangePasswordPopup
        isOpen={showPasswordPopup}
        onClose={() => setShowPasswordPopup(false)}
        onSave={handleChangePassword}
      />
    </div>
  );
}
