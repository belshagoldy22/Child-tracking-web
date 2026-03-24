import React, { useContext, useState } from "react";
import { FaEye, FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { DarkModeContext } from "../../../DashboardLayout";
import "./style.css";
import PatientAddPopup from "../../../components/PatientPopup";
import DeletePatientPopup from "../../../components/DeletePatientPopup";
import CommonPagination from "../../../components/CommonPagination";
import {
  usePatientsList,
  useCreatePatient,
  useUpdatePatient,
  useDeletePatient,
} from "../../../store/hooks/patient-hook";
import { message } from "antd";

export default function PatientList() {
  const darkMode = useContext(DarkModeContext);
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false);
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const createPatientMutation = useCreatePatient();
  const updatePatientMutation = useUpdatePatient();
  const deletePatientMutation = useDeletePatient();

  const { data, isLoading, isError, error } = usePatientsList({
    page: currentPage - 1,
    size: itemsPerPage,
    search,
  });
console.log(data);
  const patients = data?.content ?? [];
  const totalItems = data?.totalElements ?? patients.length;

  const handleAddPatient = (form) => {
    const payload = {
      name: form.name,
      age: Number(form.age) || 0,
      email: form.email,
      contactNumber: form.contactNumber,
      aadhaarNumber: form.aadhaarNumber,
      address: form.address,
      husbandName: form.husbandName,
      previousChildren: Number(form.previousChildren) || 0,
      dateOfBirth: form.DOB,
      admissionDate: form.admissionDate,
      bloodGroup: form.bloodGroup,
    };

    createPatientMutation.mutate(payload, {
      onSuccess: (response) => {
        setIsPopupOpen(false);
        if (response?.message) {
          message.success(response.message);
        }
      },
      onError: (error) => {
        console.error("Error creating patient:", error);
        const backendMessage = error?.data?.message || error?.message;
        if (backendMessage) {
          message.error(backendMessage);
        }
      },
    });
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setIsEditPopupOpen(true);
  };

  const handleSavePatient = (updatedPatient) => {
    const payload = {
      name: updatedPatient.name,
      age: Number(updatedPatient.age) || 0,
      email: updatedPatient.email,
      contactNumber: updatedPatient.contactNumber,
      aadhaarNumber: updatedPatient.aadhaarNumber,
      address: updatedPatient.address,
      husbandName: updatedPatient.husbandName,
      previousChildren: Number(updatedPatient.previousChildren) || 0,
      dateOfBirth: updatedPatient.DOB ?? updatedPatient.dateOfBirth,
      admissionDate: updatedPatient.admissionDate,
      bloodGroup: updatedPatient.bloodGroup,
    };

    updatePatientMutation.mutate(
      { id: updatedPatient.id, payload },
      {
        onSuccess: (response) => {
          setIsEditPopupOpen(false);
          setSelectedPatient(null);
          if (response?.message) {
            message.success(response.message);
          }
        },
        onError: (error) => {
          console.error("Error updating patient:", error);
          const backendMessage = error?.data?.message || error?.message;
          if (backendMessage) {
            message.error(backendMessage);
          }
        },
      }
    );
  };

  const handleDeleteClick = (patient) => {
    setSelectedPatient(patient);
    setIsDeletePopupOpen(true);
  };

  const confirmDeletePatient = () => {
    if (!selectedPatient) return;

    deletePatientMutation.mutate(selectedPatient.id, {
      onSuccess: (response) => {
        setIsDeletePopupOpen(false);
        setSelectedPatient(null);
        if (response?.message) {
          message.success(response.message);
        }
      },
      onError: (error) => {
        console.error("Error deleting patient:", error);
        const backendMessage = error?.data?.message || error?.message;
        if (backendMessage) {
          message.error(backendMessage);
        }
      },
    });
  };

  return (
    <div className={`patient-list-page ${darkMode ? "dark-mode" : "light-mode"}`}>
      {/* Header */}
      <div className="patient-list-header">
        <button
          className="add-patient-btn-main"
          onClick={() => setIsPopupOpen(true)}
        >
          + ADD PATIENT
        </button>
      </div>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search patient..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />
      </div>
      {/* Patient Table */}
      <div className="patient-table-container">
        <table className="patient-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>PATIENT ID</th>
              <th>AGE</th>
              <th>EMAIL</th>
              <th>CONTACT NUMBER</th>
              <th>ACTION</th>


            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  Loading patients...
                </td>
              </tr>
            )}
            {isError && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "red" }}>
                  {error?.message || "Failed to load patients"}
                </td>
              </tr>
            )}
            {!isLoading &&
              !isError &&
              patients.map((patient) => (
                <tr
                  key={patient.id}
                  // onClick={() =>
                  //   navigate(`/home/patientdetails/${patient.id}`, {
                  //     state: { patient },
                  //   })
                  // }
                >
                  <td>
                    <span className="patient-name">{patient.name}</span>
                  </td>
                  <td>
                    <span className="patient-id">{patient.patientId}</span>
                  </td>
                  <td>
                    <span className="age">{patient.age}</span>
                  </td>
                  <td>
                    <span className="email">{patient.email}</span>
                  </td>
                  <td>
                    <span className="contact-number">
                      {patient.contactNumber}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view-btn"
                        title="View"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/home/patientdetails/${patient.id}`, {
                            state: { patient },
                          });
                        }}
                      >
                        <FaEye />
                      </button>
                      <button
                        className="action-btn edit-btn"
                        title="Edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditPatient(patient);
                        }}
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteClick(patient);
                        }}
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <CommonPagination
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
      />
      <PatientAddPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onSubmit={handleAddPatient}
        title="Add Patient"
        submitLabel="Add Patient"
      />

      <PatientAddPopup
        isOpen={isEditPopupOpen}
        onClose={() => {
          setIsEditPopupOpen(false);
          setSelectedPatient(null);
        }}
        onSubmit={(data) => handleSavePatient({ ...selectedPatient, ...data })}
        initialData={
          selectedPatient
            ? { ...selectedPatient, DOB: selectedPatient.dateOfBirth }
            : null
        }
        title="Edit Patient"
        submitLabel="Save Changes"
      />

      <DeletePatientPopup
        isOpen={isDeletePopupOpen}
        onClose={() => {
          setIsDeletePopupOpen(false);
          setSelectedPatient(null);
        }}
        onDelete={confirmDeletePatient}
        patientName={selectedPatient?.name}
      />

    </div>
  );
}