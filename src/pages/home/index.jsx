import React from "react";
import { Link, Outlet } from "react-router-dom";

function Home() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <aside style={styles.sidebar}>
        <h3>Dashboard</h3>
        <Link to="">Dashboard</Link>
        <Link to="child">Child Details</Link>
        <Link to="vaccination">Vaccination</Link>
        <Link to="reports">Reports</Link>
        <Link to="settings">Settings</Link>
      
      </aside>

      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

const styles = {
  sidebar: {
    width: 220,
    background: "#764ba2",
    color: "#fff",
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  main: {
    flex: 1,
    padding: 20,
    background: "#f4f6f9",
  },
};

export default Home;

