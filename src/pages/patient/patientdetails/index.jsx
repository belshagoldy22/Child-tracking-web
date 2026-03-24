import React, { useContext, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { message } from "antd";
import { DarkModeContext } from "../../../DashboardLayout";
import { useToggleDeliveryStatus, usePatientCheckups, useCreatePatientCheckup, useUpdatePatientCheckup, useDeletePatientCheckup } from "../../../store/hooks/patient-hook";
import CheckupPopup from "../patientdetails/utils/checkupAddPopup";
import DeleteCheckupPopup from "../../../components/DeleteCheckupPopup";
import "./style.css";

function PatientDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const darkMode = useContext(DarkModeContext);
  const toggleDeliveryStatusMutation = useToggleDeliveryStatus();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingCheckup, setEditingCheckup] = useState(null);
  const [deletingCheckup, setDeletingCheckup] = useState(null);
  const [deliveryWithin15Days, setDeliveryWithin15Days] = useState(
    location.state?.patient?.deliveryWithin15Days ?? false
  );

  const patientFromState = location.state?.patient;
  const patient = patientFromState
    ? {
        ...patientFromState,
        contact: patientFromState.contactNumber ?? patientFromState.contact,
      }
    : null;

  const patientStringId = patient?.patientId;
  const { data: checkups = [], isLoading: checkupsLoading } = usePatientCheckups(patient?.id);
  const createCheckupMutation = useCreatePatientCheckup();
  const updateCheckupMutation = useUpdatePatientCheckup();
  const deleteCheckupMutation = useDeletePatientCheckup();

  const handleAddCheckup = (formData) => {
    createCheckupMutation.mutate(formData, {
      onSuccess: (response) => {
        if (response?.message) {
          message.success(response.message);
        }
      },
      onError: (error) => {
        const backendMessage = error?.data?.message || error?.message;
        if (backendMessage) {
          message.error(backendMessage);
        }
      },
    });
  };

  const handleUpdateCheckup = (formData) => {
    if (!editingCheckup?.id) return;
    updateCheckupMutation.mutate({ id: editingCheckup.id, payload: formData }, {
      onSuccess: (response) => {
        if (response?.message) {
          message.success(response.message);
        }
      },
      onError: (error) => {
        const backendMessage = error?.data?.message || error?.message;
        if (backendMessage) {
          message.error(backendMessage);
        }
      },
    });
  };

  const handlePopupSubmit = (formData) => {
    if (editingCheckup) {
      handleUpdateCheckup(formData);
    } else {
      handleAddCheckup(formData);
    }
  };

  const openAddPopup = () => {
    setEditingCheckup(null);
    setIsPopupOpen(true);
  };

  const openEditPopup = (checkup) => {
    setEditingCheckup(checkup);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setEditingCheckup(null);
    setIsPopupOpen(false);
  };

  const openDeletePopup = (checkup) => {
    setDeletingCheckup(checkup);
  };

  const handleDeleteCheckup = () => {
    if (!deletingCheckup?.id) return;
    deleteCheckupMutation.mutate(deletingCheckup.id, {
      onSuccess: (response) => {
        if (response?.message) {
          message.success(response.message);
        }
        setDeletingCheckup(null);
      },
      onError: (error) => {
        const backendMessage = error?.data?.message || error?.message;
        if (backendMessage) {
          message.error(backendMessage);
        }
      },
    });
  };

  return (
    <div className={`patient-details-page ${darkMode ? "dark-mode" : "light-mode"}`}>
      {/* Back Button */}
      <button 
        className="back-button"
        onClick={() => navigate("/home/patientlist")}
      >
        <FaArrowLeft className="back-button-icon" />
        Back to Mother List
      </button>

      {/* Patient Details Section */}
      <div className="patient-details-section">
        <h2 className="section-header">Mother Details</h2>
        
        <div className="patient-photo-container">
          {/* <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt={patient?.name}
            className="patient-photo-large"
          /> */}
          <div className="patient-header-content">
            <h3 className="patient-name-large">{patient?.name}</h3>

            <label className="delivery-switch">
              <span className="delivery-switch-label">Delivery within 15 days</span>
              <input
                type="checkbox"
                checked={deliveryWithin15Days}
                onChange={() => {
                  if (!patient?.id) return;

                  toggleDeliveryStatusMutation.mutate(patient.id, {
                    onSuccess: () => {
                      setDeliveryWithin15Days((prev) => !prev);
                    },
                  });
                }}
              />
              <span className="delivery-switch-slider" />
            </label>
          </div>
        </div>

        <div className="patient-info-grid">
          <div className="patient-info-item">
            <span className="patient-info-label">Patient ID</span>
            <span className="patient-info-value">
              {patient?.patientId ?? "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Age</span>
            <span className="patient-info-value">
              {patient?.age ?? "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Blood Group</span>
            <span className="patient-info-value">
              {patient?.bloodGroup ?? "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Contact Number</span>
            <span className="patient-info-value">
              {patient?.contactNumber ?? patient?.contact ?? "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Email</span>
            <span className="patient-info-value">
              {patient?.email ?? "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Number of Children</span>
            <span className="patient-info-value">
              {patient?.previousChildren ?? "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Aadhaar Number</span>
            <span className="patient-info-value">
              {patient?.aadhaarNumber ? `${patient.aadhaarNumber}` : "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Admission Date</span>
            <span className="patient-info-value">
              {patient?.admissionDate ?? "N/A"}
            </span>
          </div>
          <div className="patient-info-item">
            <span className="patient-info-label">Date of Birth</span>
            <span className="patient-info-value">
              {patient?.dateOfBirth ?? "N/A"}
            </span>
          </div>
        </div>
      </div>

      {/* Child Records Section */}
      <div className="child-records-section">
        <div className="section-header-with-button">
          <h3 className="section-header">Checkup Details</h3>
          <button 
            className="add-child-button"
            onClick={openAddPopup}
          >
            <FaPlus />
            Add Checkup
          </button>
        </div>
        
        {checkupsLoading ? (
          <div className="empty-state">Loading checkup records...</div>
        ) : checkups.length > 0 ? (
          <div className="records-table-container">
            <table className="records-table">
              <thead>
                <tr>
                  <th>SI NO</th>
                  <th>PATIENT ID</th>
                  <th>CHECKUP DATE</th>
                  <th>WEEK OF PREGNANCY</th>
                  <th>FETAL HEART RATE</th>
                  <th>SUGAR LEVEL</th>
                  <th>BLOOD PRESSURE</th>
                  <th>HEMOGLOBIN</th>
                  <th>WEIGHT</th>
                  <th>MEDICINE DETAILS</th>
                  <th>NEXT CHECKUP DATE</th>
                  <th>IMPORTANT DETAILS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {checkups.map((checkup, index) => (
                  <tr key={checkup.id ?? index}>
                    <td>{index + 1}</td>
                    <td>{checkup.patientId ?? patient?.patientId ?? "N/A"}</td>
                    <td>{checkup.checkupDate ?? "N/A"}</td>
                    <td>{checkup.weekOfPregnancy ?? "N/A"}</td>
                    <td>{checkup.fetalHeartRate ?? "N/A"}</td>
                    <td>{checkup.sugarLevel ?? "N/A"}</td>
                    <td>{checkup.bloodPressure ?? "N/A"}</td>
                    <td>{checkup.hemoglobin ?? "N/A"}</td>
                    <td>{checkup.weight ?? "N/A"}</td>
                    <td>{checkup.medicineDetails ?? "N/A"}</td>
                    <td>{checkup.nextCheckupDate ?? "N/A"}</td>
                    <td>{checkup.importantDetails ?? "N/A"}</td>
                    <td className="actions-cell">
                      <button
                        className="edit-checkup-btn"
                        onClick={() => openEditPopup(checkup)}
                        title="Edit checkup"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="delete-checkup-btn"
                        onClick={() => openDeletePopup(checkup)}
                        title="Delete checkup"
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
          <div className="empty-state">
            No checkup records available
          </div>
        )}
      </div>

      <CheckupPopup
        isOpen={isPopupOpen}
        onClose={closePopup}
        onSubmit={handlePopupSubmit}
        checkup={editingCheckup}
        defaultPatientId={patientStringId}
      />

      <DeleteCheckupPopup
        isOpen={!!deletingCheckup}
        onClose={() => setDeletingCheckup(null)}
        onDelete={handleDeleteCheckup}
        checkupDate={deletingCheckup?.checkupDate}
      />
    </div>
  );
}

export default PatientDetails;