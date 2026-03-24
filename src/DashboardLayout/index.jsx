import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect, createContext } from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaBaby,
  FaSyringe,
  FaMale
} from "react-icons/fa";
import HeaderLayout from "../layout/HeaderLayout";

export const DarkModeContext = createContext(false);

export default function DashboardLayout({ setIsLoggedIn }) {

  const location = useLocation();
  
  // Initialize darkMode from localStorage or default to false
  const [darkMode, setDarkMode] = useState(() => {
    const savedDarkMode = localStorage.getItem("darkMode");
    return savedDarkMode ? JSON.parse(savedDarkMode) : false;
  });

  // Save darkMode to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/home" || path === "/home/") return "Dashboard";
    if (path.includes("/patientdetails")) return "Patient Profile";
    if (path.includes("/patientlist")) return "Mother";
    if (path.includes("/child")) return "Child";
    if (path.includes("/vaccination")) return "Vaccination";
    if (path.includes("/motherdetails")) return "Mother Details";
    if (path.includes("/settings")) return "Settings";
    return "Dashboard";
  };

  return (

    <div style={styles.container}>
      {/* Sidebar - Full Height */}
      <aside 
        style={{
          ...styles.sidebar,
          background: darkMode 
            ? "linear-gradient(180deg, #1f2937 0%, #111827 100%)" 
            : "linear-gradient(180deg, #667eea 0%, #764ba2 100%)",
          boxShadow: darkMode 
            ? "4px 0 20px rgba(0, 0, 0, 0.3)" 
            : "4px 0 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div 
          style={{
            ...styles.logoContainer,
            borderBottom: darkMode 
              ? "1px solid rgba(255, 255, 255, 0.1)" 
              : "1px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          <FaBaby style={styles.logoIcon} />
          <h2 style={styles.logo}>
            CHILD MONITORING<br />TRACKING
          </h2>
        </div>

        <NavItem
          to="/home"
          label="Dashboard"
          icon={<FaTachometerAlt />}
          current={location.pathname}
          darkMode={darkMode}
        />

        <NavItem
          to="/home/patientlist"
          label="Mother"
          icon={<FaUsers />}
          current={location.pathname}
          darkMode={darkMode}
        />

        <NavItem
          to="/home/vaccination"
          label="Vaccination"
          icon={<FaSyringe />}
          current={location.pathname}
          darkMode={darkMode}
        />

        <NavItem
          to="/home/childlist"
          label="Child"
          icon={<FaMale />}
          current={location.pathname}
          darkMode={darkMode}
        />
      </aside>

      {/* Right Side - Header and Content */}
      <div 
        style={{
          ...styles.rightSide,
          background: darkMode ? "#111827" : "#f8fafc",
        }}
      >
        {/* Header */}
        <HeaderLayout 
          setIsLoggedIn={setIsLoggedIn} 
          pageTitle={getPageTitle()}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* Page Content */}
        <main 
          style={{
            ...styles.content,
            background: darkMode ? "#111827" : "#f8fafc",
          }}
        >
          <DarkModeContext.Provider value={darkMode}>
            <Outlet />
          </DarkModeContext.Provider>
        </main>
      </div>
    </div>

  );
}

/* Navigation Item */

function NavItem({ to, label, icon, current, darkMode }) {

  const isActive = current === to;

  return (
    <Link
      to={to}
      style={{
        ...styles.link,
        ...(isActive ? {
          ...styles.activeLink,
          backgroundColor: darkMode 
            ? "rgba(102, 126, 234, 0.3)" 
            : "rgba(255, 255, 255, 0.15)",
          boxShadow: darkMode 
            ? "0 4px 12px rgba(102, 126, 234, 0.2)" 
            : "0 4px 12px rgba(0, 0, 0, 0.15)",
        } : {}),
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.backgroundColor = darkMode 
            ? "rgba(102, 126, 234, 0.2)" 
            : "rgba(255, 255, 255, 0.1)";
          e.currentTarget.style.transform = "translateX(4px)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.transform = "translateX(0)";
        }
      }}
    >
      {icon}
      {label}
    </Link>
  );
}

/* Styles */

const styles = {

  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Poppins, sans-serif",
  },

  sidebar: {
    width: "265x",
    height: "100vh",
    background: "linear-gradient(180deg, #667eea 0%, #764ba2 100%)",
    color: "#ffffff",
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
    boxShadow: "4px 0 20px rgba(0, 0, 0, 0.1)",
    position: "relative",
    transition: "all 0.3s ease",
  },

  rightSide: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    background: "#f8fafc",
    transition: "background 0.3s ease",
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "30px",
    paddingBottom: "4px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
  },

  logoIcon: {
    fontSize: "24px",
    flexShrink: 0,
  },

  logo: {
    margin: 0,
    fontWeight: "700",
    fontSize: "16px",
    letterSpacing: "0.5px",
    lineHeight: "1.4",
  },

  link: {
    textDecoration: "none",
    color: "rgba(255, 255, 255, 0.9)",
    padding: "14px 18px",
    marginBottom: "8px",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "15px",
    fontWeight: "500",
  },

  activeLink: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    color: "#ffffff",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    transform: "translateX(4px)",
  },

  content: {
    flex: 1,
    padding: "20px 24px",
    background: "#f8fafc",
    overflowY: "auto",
    overflowX: "hidden",
    transition: "background 0.3s ease",
  }

};