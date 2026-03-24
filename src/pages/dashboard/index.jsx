import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { FaUsers, FaChild, FaSyringe, FaCalendarCheck } from "react-icons/fa";
import { DarkModeContext } from "../../DashboardLayout";
import ChildAddPopup from "../../components/ChildAddPopup";
import PatientAddPopup from "../../components/PatientPopup";
import { useDashboard } from "../../store/hooks/dashboard-hooks";
import "./style.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const darkMode = useContext(DarkModeContext);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isPatientPopupOpen, setIsPatientPopupOpen] = useState(false);

  const { data, isLoading, isError } = useDashboard();
  const dashboard = data?.data || {};
  const deliveryList = dashboard.deliveryList || [];

  const handleAddChild = (childData) => {
    console.log("Child added:", childData);
    setIsPopupOpen(false);
  };

  const handleAddPatient = (patientData) => {
    console.log("Patient added:", patientData);
    setIsPatientPopupOpen(false);
  };

  const cards = [
    {
      title: "Parents",
      value: dashboard.parentCount ?? 0,
      color: "blue",
      icon: <FaUsers />,
      path: "/home/patientlist",
    },
    {
      title: "Children",
      value: dashboard.childCount ?? 0,
      color: "green",
      icon: <FaChild />,
      path: "/home/childlist",
    },
    {
      title: "Today Vaccinations",
      value: dashboard.upcomingVaccinationCount ?? 0,
      color: "orange",
      icon: <FaSyringe />,
      path: "/home/vaccination",
    },
    {
      title: "Upcoming Deliveries",
      value: dashboard.upcomingDeliveryCount ?? 0,
      color: "purple",
      icon: <FaCalendarCheck />,
      path: "/home/patientlist",
    },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`dashboard-page ${darkMode ? "dark-mode" : "light-mode"}`}
    >
      <div className="dashboard-grid">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => card.path && navigate(card.path)}
            className={`dashboard-card border-${card.color} ${darkMode ? "dark-mode" : ""} ${card.path ? "clickable" : ""}`}
          >
            <div className="dashboard-card-top-row">
              <div className={`dashboard-card-icon-wrapper ${card.color}`}>
                {card.icon}
              </div>
              <h3 className="dashboard-card-title">{card.title}</h3>
            </div>

            <h1 className={`dashboard-card-value ${card.color}`}>
              {isLoading ? "-" : card.value}
            </h1>
          </motion.div>
        ))}
      </div>

      {/* Upcoming Deliveries */}
      <div className="dashboard-section">
        <h2 className="dashboard-section-title">Upcoming Deliveries</h2>
        {isLoading ? (
          <div className="no-patients-message">
            <p>Loading dashboard...</p>
          </div>
        ) : isError ? (
          <div className="no-patients-message">
            <p>Failed to load dashboard data.</p>
          </div>
        ) : deliveryList.length > 0 ? (
          <div className="delivered-patients-container">
            <table className="delivered-patients-table">
              <thead>
                <tr>
                  <th>NAME</th>
                  <th>PATIENT ID</th>
                  <th>AGE</th>
                  <th>EMAIL</th>
                  <th>CONTACT</th>
                  <th>AADHAAR</th>
                  {/* <th>ADDRESS</th> */}
                  {/* <th>HUSBAND NAME</th> */}
                  {/* <th>PREVIOUS CHILDREN</th> */}
                  {/* <th>ADMISSION DATE</th> */}
                  {/* <th>BLOOD GROUP</th> */}
                </tr>
              </thead>
              <tbody>
                {deliveryList.map((item, index) => (
                  <tr
                    key={index}
                    onClick={() =>
                      navigate(`/home/patientdetails/${item.patientId}`, {
                        state: { patient: item },
                      })
                    }
                  >
                    <td>
                      <span className="patient-name">{item.name}</span>
                    </td>
                    <td>
                      {item.patientId}
                    </td>
                    <td>
                      {item.age}
                    </td>
                    <td>
                      {item.email}
                    </td>
                    <td>{item.contactNumber}</td>
                    <td>{item.aadhaarNumber}</td>
                    {/* <td>{item.address}</td> */}
                    {/* <td>{item.husbandName}</td> */}
                    {/* <td>{item.previousChildren}</td> */}
                    {/* <td>{item.admissionDate}</td> */}
                    {/* <td>{item.bloodGroup}</td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-patients-message">
            <p>No upcoming deliveries.</p>
          </div>
        )}
      </div>

      {/* Add Child Popup */}
      <ChildAddPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onAdd={handleAddChild}
      />
      {isPatientPopupOpen && <PatientAddPopup isOpen={isPatientPopupOpen} onClose={() => setIsPatientPopupOpen(false)} onAdd={handleAddPatient} />}
    </motion.div>
  );
}