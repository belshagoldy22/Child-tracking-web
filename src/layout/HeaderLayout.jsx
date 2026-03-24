import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt, FaSyncAlt } from "react-icons/fa";
import { message } from "antd";
import { useAuthPermissionContext } from '../context/auth-context';
import NotificationDropdown from "../components/NotificationDropdown";
import { useRunNotificationScheduler } from "../store/hooks/notification-hook";
import "./HeaderLayout.css";

function HeaderLayout({ pageTitle, darkMode, setDarkMode }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { setAuthInitial } = useAuthPermissionContext();
  const navigate = useNavigate();
  const runScheduler = useRunNotificationScheduler();

  const handleLogout = () => {
    setTimeout(() => {
      localStorage.removeItem("authToken"); 
      setAuthInitial(false);
      navigate("/");
    }, 1000);
    message.success("Logged out successfully");
  };

  return (
    <header className={`app-header ${darkMode ? "dark-mode" : ""}`}>
      <div className="header-content">
        <div className="header-left">
          {pageTitle && <h1 className="header-title">{pageTitle}</h1>}
        </div>

        <div className="header-right">
          <button
            className={`header-refresh-btn ${runScheduler.isPending ? "header-spin" : ""}`}
            title="Refresh notifications"
            onClick={() => runScheduler.mutate()}
            disabled={runScheduler.isPending}
          >
            <FaSyncAlt />
          </button>
          <button 
            className="dark-mode-btn"
            onClick={() => setDarkMode && setDarkMode(!darkMode)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          {/* Notifications */}
          <NotificationDropdown darkMode={darkMode} />

          {/* Profile Menu */}
          <div className="profile-menu-wrapper">
            <FaUserCircle
              className="header-icon profile-icon"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            />
            
            {showProfileMenu && (
              <div className="profile-dropdown">
                <div
                  className="profile-dropdown-header"
                  onClick={() => {
                    navigate("/home/settings");
                    setShowProfileMenu(false);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      navigate("/home/settings");
                      setShowProfileMenu(false);
                    }
                  }}
                >
                  <FaUserCircle className="profile-avatar" />
                  <div className="profile-info">
                    <p className="profile-name">Admin User</p>
                    <p className="profile-email">admin@hospital.com</p>
                  </div>
                </div>
                <div className="profile-dropdown-divider"></div>
                <div className="profile-dropdown-item" onClick={handleLogout}>
                  <FaSignOutAlt className="dropdown-icon" />
                  <span>Logout</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeaderLayout;
