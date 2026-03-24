import React, { useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaPlus, FaTrash } from "react-icons/fa";
import { DarkModeContext } from "../../DashboardLayout";
import AddMedicinePopup from "../../components/AddMedicinePopup";
import DeleteMedicinePopup from "../../components/DeleteMedicinePopup";
import "./style.css";

export default function MotherDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const darkMode = useContext(DarkModeContext);
  const patient = location.state?.patient || {
    id: 1,
    name: "Alice Johnson",
    photo: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
    diagnosis: "Hypertension",
    gravida: "G2P1",
    gestation: 38,
    deliveryMode: "Normal",
    age: 32,
    sex: "Female",
    contact: "9876543210",
    email: "alice@gmail.com"
  };

  const [selectedWeek, setSelectedWeek] = useState(patient.gestation || 25);
  const [showAddMedicinePopup, setShowAddMedicinePopup] = useState(false);
  const [showDeleteMedicinePopup, setShowDeleteMedicinePopup] = useState(false);
  const [medicineToDelete, setMedicineToDelete] = useState({ week: null, index: null, name: "" });
  
  // Sample weekly gestation data with medicines
  const [weeklyData, setWeeklyData] = useState(() => {
    // Generate sample data for weeks 1-42
    const data = {};
    for (let week = 1; week <= 42; week++) {
      data[week] = {
        medicines: week <= patient.gestation ? generateMedicinesForWeek(week, patient.diagnosis) : [],
        notes: week <= patient.gestation ? generateNotesForWeek(week) : "",
        checkupDate: week <= patient.gestation ? generateCheckupDate(week) : null
      };
    }
    return data;
  });

  function generateMedicinesForWeek(week, diagnosis) {
    const baseMedicines = [
      { name: "Folic Acid", dosage: "400mg", frequency: "Once daily" },
      { name: "Iron Supplements", dosage: "65mg", frequency: "Once daily" },
      { name: "Calcium", dosage: "1000mg", frequency: "Once daily" }
    ];

    const diagnosisMedicines = {
      "Hypertension": [
        { name: "Methyldopa", dosage: "250mg", frequency: "Twice daily" },
        { name: "Labetalol", dosage: "100mg", frequency: "Twice daily" }
      ],
      "Gestational Diabetes": [
        { name: "Metformin", dosage: "500mg", frequency: "Twice daily" },
        { name: "Insulin", dosage: "As prescribed", frequency: "As needed" }
      ],
      "Pre-eclampsia": [
        { name: "Methyldopa", dosage: "250mg", frequency: "Twice daily" },
        { name: "Aspirin", dosage: "75mg", frequency: "Once daily" }
      ],
      "Anemia": [
        { name: "Iron Supplements", dosage: "65mg", frequency: "Twice daily" },
        { name: "Vitamin B12", dosage: "1000mcg", frequency: "Once daily" }
      ]
    };

    const medicines = [...baseMedicines];
    if (diagnosisMedicines[diagnosis]) {
      medicines.push(...diagnosisMedicines[diagnosis]);
    }

    // Add week-specific medicines
    if (week >= 12 && week <= 16) {
      medicines.push({ name: "Vitamin D", dosage: "1000 IU", frequency: "Once daily" });
    }
    if (week >= 20) {
      medicines.push({ name: "DHA Supplements", dosage: "200mg", frequency: "Once daily" });
    }

    return medicines;
  }

  function generateNotesForWeek(week) {
    const notes = [
      "Regular checkup completed. All vitals normal.",
      "Ultrasound scan scheduled. Fetal growth on track.",
      "Blood pressure monitoring. Stable readings.",
      "Glucose levels checked. Within normal range.",
      "Weight gain appropriate. Nutrition counseling provided."
    ];
    return notes[week % notes.length];
  }

  function generateCheckupDate(week) {
    const today = new Date();
    const checkupDate = new Date(today);
    checkupDate.setDate(today.getDate() - ((patient.gestation - week) * 7));
    return checkupDate.toLocaleDateString('en-GB');
  }

  const currentWeekData = weeklyData[selectedWeek] || { medicines: [], notes: "", checkupDate: null };
  const progress = (selectedWeek / 42) * 100;

  const handleAddMedicine = (week) => {
    setShowAddMedicinePopup(true);
  };

  const handleSaveMedicine = (medicineData) => {
    setWeeklyData(prev => ({
      ...prev,
      [selectedWeek]: {
        ...prev[selectedWeek],
        medicines: [
          ...prev[selectedWeek].medicines,
          medicineData
        ]
      }
    }));
  };

  const handleDeleteMedicine = (week, index) => {
    const medicine = weeklyData[week]?.medicines[index];
    setMedicineToDelete({ week, index, name: medicine?.name || "" });
    setShowDeleteMedicinePopup(true);
  };

  const confirmDeleteMedicine = () => {
    const { week, index } = medicineToDelete;
    setWeeklyData(prev => ({
      ...prev,
      [week]: {
        ...prev[week],
        medicines: prev[week].medicines.filter((_, i) => i !== index)
      }
    }));
    setMedicineToDelete({ week: null, index: null, name: "" });
  };

  return (
    <div className={`mother-details-page ${darkMode ? "dark-mode" : "light-mode"}`}>
      {/* Back Button */}
      <button 
        className="back-button"
        onClick={() => navigate("/home/patientlist")}
      >
        <FaArrowLeft className="back-button-icon" />
        Back to Patient List
      </button>

      {/* Mother Profile Section */}
      <div className="mother-profile-section">
        <h2 className="section-header">Mother Profile - Weekly Gestation</h2>
        
        <div className="mother-profile-grid">
          <div className="profile-item">
            <img
              src={patient.photo}
              alt={patient.name}
              className="mother-photo"
            />
            <div className="profile-info">
              <h3 className="mother-name">{patient.name}</h3>
              <p className="mother-id">ID: {patient.id}</p>
            </div>
          </div>
          
          <div className="profile-details">
            <div className="detail-item">
              <span className="detail-label">Diagnosis</span>
              <span className="detail-value">{patient.diagnosis}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Gravida</span>
              <span className="detail-value">{patient.gravida}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Current Week</span>
              <span className="detail-value">Week {selectedWeek}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Risk Level</span>
              <span className={`risk-badge ${patient.diagnosis === "Hypertension" || patient.diagnosis === "Pre-eclampsia" ? "high" : "normal"}`}>
                {patient.diagnosis === "Hypertension" || patient.diagnosis === "Pre-eclampsia" ? "High Risk" : "Normal Risk"}
              </span>
            </div>
          </div>
        </div>

        {/* Pregnancy Progress */}
        <div className="progress-section">
          <p className="progress-label">Pregnancy Progress</p>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="progress-text">{selectedWeek} of 42 weeks</p>
        </div>

        {/* Weekly Selector */}
        <div className="weekly-selector-section">
          <h3 className="subsection-header">Select Week</h3>
          <div className="week-container">
            {Array.from({ length: 42 }, (_, i) => i + 1).map((week) => (
              <button
                key={week}
                className={`week-button ${week === selectedWeek ? "active" : ""} ${week > patient.gestation ? "future" : ""}`}
                onClick={() => setSelectedWeek(week)}
                disabled={week > patient.gestation}
              >
                {week}
              </button>
            ))}
          </div>
        </div>

        {/* Week Details */}
        <div className="week-details-section">
          <h3 className="subsection-header">Week {selectedWeek} Details</h3>
          
          {currentWeekData.checkupDate && (
            <div className="checkup-info">
              <span className="checkup-label">Last Checkup:</span>
              <span className="checkup-date">{currentWeekData.checkupDate}</span>
            </div>
          )}

          {currentWeekData.notes && (
            <div className="notes-section">
              <h4 className="notes-header">Notes</h4>
              <p className="notes-text">{currentWeekData.notes}</p>
            </div>
          )}

          {/* Medicines Section */}
          <div className="medicines-section">
            <div className="medicines-header">
              <h4 className="medicines-title">Medicines Taken - Week {selectedWeek}</h4>
              <button 
                className="add-medicine-btn"
                onClick={() => handleAddMedicine(selectedWeek)}
              >
                + Add Medicine
              </button>
            </div>

            {currentWeekData.medicines.length > 0 ? (
              <div className="medicines-table-container">
                <table className="medicines-table">
                  <thead>
                    <tr>
                      <th>Medicine Name</th>
                      <th>Dosage</th>
                      <th>Frequency</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentWeekData.medicines.map((medicine, index) => (
                      <tr key={index}>
                        <td>{medicine.name}</td>
                        <td>{medicine.dosage}</td>
                        <td>{medicine.frequency}</td>
                        <td>
                          <button
                            className="delete-medicine-btn"
                            onClick={() => handleDeleteMedicine(selectedWeek, index)}
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="no-medicines">
                <p>No medicines recorded for this week.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AddMedicinePopup
        isOpen={showAddMedicinePopup}
        onClose={() => setShowAddMedicinePopup(false)}
        onAdd={handleSaveMedicine}
        week={selectedWeek}
      />

      <DeleteMedicinePopup
        isOpen={showDeleteMedicinePopup}
        onClose={() => {
          setShowDeleteMedicinePopup(false);
          setMedicineToDelete({ week: null, index: null, name: "" });
        }}
        onDelete={confirmDeleteMedicine}
        medicineName={medicineToDelete.name}
      />
    </div>
  );
}
