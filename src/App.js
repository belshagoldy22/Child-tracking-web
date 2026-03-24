import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./login";
import DashboardLayout from "./DashboardLayout";
import Dashboard from "./pages/dashboard";
import ChildDetails from "./pages/childdetails";
import Vaccination from "./pages/vaccination";
import Settings from "./pages/settings";
import Motherdetails from "./pages/motherdetails";
import PatientsList from "./pages/patient/patientlist";
import PatientDetails from "./pages/patient/patientdetails";
import ChildList from "./pages/childlist";
import { useAuthPermissionContext } from './context/auth-context';

function App() {

  const { authInitial } = useAuthPermissionContext();
  const isAuthenticated = authInitial;

  return (
    <BrowserRouter>
      <Routes>
        {/* Login page */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? <Navigate to="/home" replace /> : <Login setIsLoggedIn={isAuthenticated} />
          } 
        />

        {/* Protected Dashboard routes */}
        <Route 
          path="/home" 
          element={
            isAuthenticated ? (
              <DashboardLayout setIsLoggedIn={isAuthenticated} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="child" element={<ChildDetails />} />
          <Route path="vaccination" element={<Vaccination />} />
          <Route path="settings" element={<Settings setIsLoggedIn={isAuthenticated} />} />
          <Route path="motherdetails" element={<Motherdetails />} />
          <Route path="patientlist" element={<PatientsList />} />
          <Route path="patientdetails/:id" element={<PatientDetails/>} />
          <Route path="childlist" element={<ChildList/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;