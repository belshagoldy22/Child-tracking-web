import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaBell, FaEye, FaEdit, FaTrash, FaFilePdf, FaPlus } from "react-icons/fa";
import { DarkModeContext } from "../../DashboardLayout";
import ChildCheckupPopup from "../../components/ChildCheckupPopup";
import DeleteCheckupPopup from "../../components/DeleteCheckupPopup";
import ChildVaccinationRecordPopup from "../../components/AddChildVaccinationPopup";
import DeleteVaccinationPopup from "../../components/DeleteVaccinationPopup";
import { getBirthCertificateNumber } from "../../helpers/birth-certificate";
import { useChildCheckups, useCreateChildCheckup, useUpdateChildCheckup, useDeleteChildCheckup } from "../../store/hooks/checkup-hook";
import { useChildVaccinations, useCreateVaccinationAppointment, useUpdateVaccination, useDeleteVaccination } from "../../store/hooks/vaccination-hook";
import { message } from "antd";
import "./style.css";

export default function ChildDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const darkMode = useContext(DarkModeContext);

  const locationChild = location.state?.child;
  const [isCheckupPopupOpen, setIsCheckupPopupOpen] = useState(false);
  const [isEditCheckupPopupOpen, setIsEditCheckupPopupOpen] = useState(false);
  const [isDeleteCheckupPopupOpen, setIsDeleteCheckupPopupOpen] = useState(false);
  const [selectedCheckup, setSelectedCheckup] = useState(null);
  const [checkupToDelete, setCheckupToDelete] = useState(null);
  const [isVaccinationPopupOpen, setIsVaccinationPopupOpen] = useState(false);
  const [isEditVaccinationPopupOpen, setIsEditVaccinationPopupOpen] = useState(false);
  const [isDeleteVaccinationPopupOpen, setIsDeleteVaccinationPopupOpen] = useState(false);
  const [selectedVaccination, setSelectedVaccination] = useState(null);
  const [vaccinationToDelete, setVaccinationToDelete] = useState(null);
  const [vaccinationApiErrors, setVaccinationApiErrors] = useState({});

  const [child] = useState(() => ({
    id: locationChild?.childId ?? locationChild?.id ?? "CH-001",
    childId: locationChild?.childId,
    uuid: locationChild?.uuid,
    name: locationChild?.childName ?? locationChild?.name ?? "Aarav Mehta",
    motherName: locationChild?.motherName ?? "N/A",
    dob: locationChild?.dateOfBirth ?? locationChild?.dob ?? "2018-05-12",
    dateOfBirth: locationChild?.dateOfBirth,
    age: locationChild?.age ?? 5,
    gender: locationChild?.gender ?? "Male",
    blood: locationChild?.bloodGroup ?? locationChild?.blood ?? "O+",
    certificateNo:
      locationChild?.certificateNo ??
      getBirthCertificateNumber(
        locationChild?.childId ?? locationChild?.id,
        locationChild?.dateOfBirth ?? locationChild?.dob
      ),
    vaccine: locationChild?.vaccine ?? "BCG",
  }));

  const [vaccines] = useState([
    { id: 1, name: "BCG", date: "2018-05-12", status: "Completed" },
    { id: 2, name: "Hepatitis B", date: "2018-06-15", status: "Completed" },
    { id: 3, name: "Polio Booster", date: "2026-02-25", status: "Upcoming" },
    { id: 4, name: "MMR", date: "2026-02-28", status: "Upcoming" },
  ]);

  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    const today = new Date();
    setReminders(
      vaccines.filter((v) => {
        const diff = (new Date(v.date) - today) / (1000 * 60 * 60 * 24);
        return diff >= 0 && diff <= 7;
      })
    );
  }, [vaccines]);

  const childId = child.childId ?? child.id;
  const { data: checkupsFromApi = [], isLoading: checkupsLoading, isError: checkupsError, error: checkupsErrorMsg } = useChildCheckups(childId);
  const [checkups, setCheckups] = useState([]);
  const createCheckupMutation = useCreateChildCheckup();
  const updateCheckupMutation = useUpdateChildCheckup();
  const deleteCheckupMutation = useDeleteChildCheckup();

  useEffect(() => {
    setCheckups(checkupsFromApi);
  }, [checkupsFromApi]);

  const { data: vaccinationsFromApi = [], isLoading: vaccinationsLoading, isError: vaccinationsError, error: vaccinationsErrorMsg } = useChildVaccinations(childId);
  const [vaccinations, setVaccinations] = useState([]);
  const createVaccinationMutation = useCreateVaccinationAppointment();
  const updateVaccinationMutation = useUpdateVaccination();
  const deleteVaccinationMutation = useDeleteVaccination();
  useEffect(() => {
    setVaccinations(vaccinationsFromApi);
  }, [vaccinationsFromApi]);

  const handleAddVaccination = async (formData) => {
    setVaccinationApiErrors({});
    const payload = {
      childId: Number(formData.childId ?? childId) || 0,
      vaccineId: Number(formData.vaccineId) || 0,
      scheduledDate: formData.scheduledDate || "",
      remarks: formData.remarks || "",
    };
    try {
      const response = await createVaccinationMutation.mutateAsync(payload);
      if (response?.message) message.success(response.message);
      setVaccinationApiErrors({});
    } catch (err) {
      const errorMessages = err?.data?.errorMessages || err?.errorMessages;
      const duplicate = errorMessages?.duplicate;
      const msg = Array.isArray(duplicate) ? duplicate[0] : undefined;
      setVaccinationApiErrors(msg ? { vaccineId: msg } : {});
      throw err;
    }
  };

  const handleEditVaccinationClick = (v) => {
    setSelectedVaccination(v);
    setVaccinationApiErrors({});
    setIsEditVaccinationPopupOpen(true);
  };

  const handleSaveVaccination = async (formData) => {
    if (!selectedVaccination?.id) return;
    setVaccinationApiErrors({});
    const payload = {
      childId: Number(formData.childId ?? childId) || 0,
      vaccineId: Number(formData.vaccineId) || 0,
      scheduledDate: formData.scheduledDate || "",
      vaccinatedDate: formData.vaccinatedDate || null,
      status: "COMPLETED",
      remarks: formData.remarks || "",
    };
    try {
      const response = await updateVaccinationMutation.mutateAsync({
        id: selectedVaccination.id,
        payload,
      });
      if (response?.message) message.success(response.message);
      setSelectedVaccination(null);
      setVaccinationApiErrors({});
    } catch (err) {
      const errorMessages = err?.data?.errorMessages || err?.errorMessages;
      const duplicate = errorMessages?.duplicate;
      const msg = Array.isArray(duplicate) ? duplicate[0] : undefined;
      setVaccinationApiErrors(msg ? { vaccineId: msg } : {});
      throw err;
    }
  };

  const handleDeleteVaccinationClick = (v) => {
    setVaccinationToDelete(v);
    setIsDeleteVaccinationPopupOpen(true);
  };

  const confirmDeleteVaccination = () => {
    if (!vaccinationToDelete) return;
    deleteVaccinationMutation.mutate(vaccinationToDelete.id, {
      onSuccess: (response) => {
        if (response?.message) message.success(response.message);
        setIsDeleteVaccinationPopupOpen(false);
        setVaccinationToDelete(null);
      },
    });
  };

  const handleAddCheckup =(checkupData) => {
    const payload = {
      childId: Number(checkupData.childId ?? childId) || 0,
      checkupDate: checkupData.checkupDate || "",
      weight: Number(checkupData.weight) || 0,
      height: Number(checkupData.height) || 0,
      temperature: Number(checkupData.temperature) || 0,
      heartRate: Number(checkupData.heartRate) || 0,
      checkupReason: checkupData.checkupReason || "",
      medicineDetails: checkupData.medicineDetails || "",
      nextCheckupDate: checkupData.nextCheckupDate || "",
      importantDetails: checkupData.importantDetails || "",
    };
    createCheckupMutation.mutate(payload, {
      onSuccess: () => setIsCheckupPopupOpen(false),
    });
  };

  const handleEditClick = (checkup) => {
    setSelectedCheckup({
      ...checkup,
      uuid: child.uuid   
    });
    setIsEditCheckupPopupOpen(true);
  };

  const handleSaveCheckup = (updated) => {
    const payload = {
      childId: Number(updated.childId ?? childId) || 0,
      checkupDate: updated.checkupDate || "",
      weight: Number(updated.weight) || 0,
      height: Number(updated.height) || 0,
      temperature: Number(updated.temperature) || 0,
      heartRate: Number(updated.heartRate) || 0,
      checkupReason: updated.checkupReason || "",
      medicineDetails: updated.medicineDetails || "",
      nextCheckupDate: updated.nextCheckupDate || "",
      importantDetails: updated.importantDetails || "",
    };
    updateCheckupMutation.mutate(
      { id: updated.id, payload, childId },
      {
        onSuccess: () => {
          setIsEditCheckupPopupOpen(false);
          setSelectedCheckup(null);
        },
      }
    );
  };

  const handleDeleteCheckupClick = (checkup) => {
    setCheckupToDelete(checkup);
    setIsDeleteCheckupPopupOpen(true);
  };

  const confirmDeleteCheckup = () => {
    if (!checkupToDelete) return;
    deleteCheckupMutation.mutate(checkupToDelete.id, {
      onSuccess: () => {
        setIsDeleteCheckupPopupOpen(false);
        setCheckupToDelete(null);
      },
    });
  };

  return (
    <div className={`child-details-page ${darkMode ? "dark-mode" : "light-mode"}`}>
      {/* Back Button */}
      <button
        className="back-button"
        onClick={() => navigate("/home/childlist")}
      >
        <FaArrowLeft className="back-button-icon" />
        Back to Child List
      </button>

      {/* Child Profile Card */}
      <div className="child-details-section">
        <h2 className="section-header">Child Profile</h2>

        {reminders.length > 0 && (
          <div className="reminder-box">
            <FaBell />
            <span className="reminder-text">
              Upcoming:
              {reminders.map((r) => (
                <strong key={r.id} className="reminder-item">
                  {r.name}
                </strong>
              ))}
            </span>
          </div>
        )}

        <div className="child-info-grid">
          <ChildInfoItem label="Child ID" value={child.uuid ?? child.id} />
          <ChildInfoItem label="Name" value={child.name} />
          <ChildInfoItem label="Mother Name" value={child.motherName} />
          <ChildInfoItem label="DOB" value={child.dob} />
          <ChildInfoItem label="Age" value={`${child.age} Years`} />
          <ChildInfoItem label="Gender" value={child.gender} />
          <ChildInfoItem label="Blood Group" value={child.blood} />
          <ChildInfoItem label="Primary Vaccine" value={child.vaccine} />
        </div>

        {/* <h3 className="section-subtitle">Birth Certificate</h3>
        <div className="certificate-box">
          <p>
            <strong>Certificate No:</strong>{" "}
            {child.certificateNo ||
              getBirthCertificateNumber(
                child.childId ?? child.id,
                child.dateOfBirth ?? child.dob
              )}
          </p>
           <div className="icon-group">
            <FaEye /> <FaFilePdf />
          </div> 
        </div> */}
      </div>

      {/* Child Checkup Table */}
      <div className="growth-section">
        <div className="section-header-row">
          <h3 className="section-header">Child Checkup</h3>
          <button
            className="add-checkup-btn"
            onClick={() => setIsCheckupPopupOpen(true)}
            type="button"
          >
            <FaPlus />
            Add Child Checkup
          </button>
        </div>

        <div className="growth-table-wrapper">
          <table className="growth-table">
            <thead>
              <tr>
                <th>Checkup Date</th>
                <th>Weight</th>
                <th>Height</th>
                <th>Temp</th>
                <th>Heart Rate</th>
                <th>Reason</th>
                <th>Medicine</th>
                <th>Next Date</th>
                <th>Important</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {checkupsLoading && (
                <tr>
                  <td colSpan="10" style={{ textAlign: "center", padding: "20px" }}>
                    Loading checkups...
                  </td>
                </tr>
              )}
              {checkupsError && (
                <tr>
                  <td colSpan="10" style={{ textAlign: "center", padding: "20px", color: "red" }}>
                    {checkupsErrorMsg?.message || "Failed to load checkups"}
                  </td>
                </tr>
              )}
              {!checkupsLoading && !checkupsError && checkups.length > 0 ? (
                checkups.map((c) => (
                  <tr key={c.id ?? `${c.childId}-${c.checkupDate}`}>
                    <td>{c.checkupDate || "—"}</td>
                    <td>{c.weight ?? "—"}</td>
                    <td>{c.height ?? "—"}</td>
                    <td>{c.temperature ?? "—"}</td>
                    <td>{c.heartRate ?? c.fetalHeartRate ?? "—"}</td>
                    <td>{c.checkupReason || "—"}</td>
                    <td>{c.medicineDetails || "—"}</td>
                    <td>{c.nextCheckupDate || "—"}</td>
                    <td>{c.importantDetails || "—"}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="icon-btn edit"
                          type="button"
                          onClick={() => handleEditClick(c)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="icon-btn delete"
                          type="button"
                          onClick={() => handleDeleteCheckupClick(c)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                !checkupsLoading &&
                !checkupsError && (
                  <tr>
                    <td colSpan="10" style={{ textAlign: "center", padding: "20px" }}>
                      No checkups found
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Child Vaccination Table */}
      <div className="growth-section">
        <div className="section-header-row">
          <h3 className="section-header">Child Vaccination</h3>
          <button
            className="add-checkup-btn"
            onClick={() => setIsVaccinationPopupOpen(true)}
            type="button"
          >
            <FaPlus />
            Add Vaccination
          </button>
        </div>

        <div className="growth-table-wrapper">
          <table className="growth-table">
            <thead>
              <tr>
                <th>Vaccine</th>
                <th>Scheduled Date</th>
                <th>Vaccinated Date</th>
                <th>Status</th>
                <th>Remarks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vaccinationsLoading && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                    Loading vaccinations...
                  </td>
                </tr>
              )}
              {vaccinationsError && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "20px", color: "red" }}>
                    {vaccinationsErrorMsg?.message || "Failed to load vaccinations"}
                  </td>
                </tr>
              )}
              {!vaccinationsLoading && !vaccinationsError && vaccinations.length > 0 ? (
                vaccinations.map((v) => (
                  <tr key={v.id ?? `${v.vaccineId}-${v.scheduledDate}`}>
                    <td>{v.vaccineName ?? (v.vaccineId != null ? `Vaccine #${v.vaccineId}` : "—")}</td>
                    <td>{v.scheduledDate ?? "—"}</td>
                    <td>{v.vaccinatedDate != null ? v.vaccinatedDate : "—"}</td>
                    <td>
                      <span className={`vaccine-status ${v.status === "COMPLETED" ? "completed" : "pending"}`}>
                        {v.status ?? "—"}
                      </span>
                    </td>
                    <td>{v.remarks ?? "—"}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="icon-btn edit"
                          type="button"
                          onClick={() => handleEditVaccinationClick(v)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="icon-btn delete"
                          type="button"
                          onClick={() => handleDeleteVaccinationClick(v)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                !vaccinationsLoading &&
                !vaccinationsError && (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                      No vaccinations found
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ChildCheckupPopup
        isOpen={isCheckupPopupOpen}
        onClose={() => setIsCheckupPopupOpen(false)}
        onSubmit={handleAddCheckup}
        childId={child.id}
        initialData={{ uuid: child.uuid }}
        title="Add Child Checkup"
        submitLabel="Add Checkup"
      />

      <ChildCheckupPopup
        isOpen={isEditCheckupPopupOpen}
        onClose={() => {
          setIsEditCheckupPopupOpen(false);
          setSelectedCheckup(null);
        }}
        onSubmit={(data) => handleSaveCheckup({ ...selectedCheckup, ...data })}
        childId={child.id}
        initialData={selectedCheckup}
        title="Edit Child Checkup"
        submitLabel="Save Changes"
      />

      <DeleteCheckupPopup
        isOpen={isDeleteCheckupPopupOpen}
        onClose={() => {
          setIsDeleteCheckupPopupOpen(false);
          setCheckupToDelete(null);
        }}
        onDelete={confirmDeleteCheckup}
        checkupDate={checkupToDelete?.checkupDate}
        checkupReason={checkupToDelete?.checkupReason}
      />

      <ChildVaccinationRecordPopup
        isOpen={isVaccinationPopupOpen}
        onClose={() => {
          setIsVaccinationPopupOpen(false);
          setVaccinationApiErrors({});
        }}
        onSubmit={handleAddVaccination}
        apiErrors={vaccinationApiErrors}
        initialData={{ childId }}
        title="Add Vaccination Record"
        submitLabel="Save"
      />

      <ChildVaccinationRecordPopup
        isOpen={isEditVaccinationPopupOpen}
        onClose={() => {
          setIsEditVaccinationPopupOpen(false);
          setSelectedVaccination(null);
          setVaccinationApiErrors({});
        }}
        onSubmit={handleSaveVaccination}
        apiErrors={vaccinationApiErrors}
        initialData={
          selectedVaccination
            ? {
                childId: selectedVaccination.childId ?? childId,
                vaccineId: selectedVaccination.vaccineId ?? "",
                scheduledDate: selectedVaccination.scheduledDate ?? "",
                vaccinatedDate: selectedVaccination.vaccinatedDate ?? "",
                status: selectedVaccination.status ?? "PENDING",
                remarks: selectedVaccination.remarks ?? "",
              }
            : null
        }
        title="Edit Vaccination Record"
        submitLabel="Save Changes"
      />

      <DeleteVaccinationPopup
        isOpen={isDeleteVaccinationPopupOpen}
        onClose={() => {
          setIsDeleteVaccinationPopupOpen(false);
          setVaccinationToDelete(null);
        }}
        onDelete={confirmDeleteVaccination}
        vaccineLabel={vaccinationToDelete != null ? (vaccinationToDelete.vaccineName ?? (vaccinationToDelete.vaccineId != null ? `Vaccine #${vaccinationToDelete.vaccineId}` : null)) : null}
        scheduledDate={vaccinationToDelete?.scheduledDate}
      />
    </div>
  );
}

function ChildInfoItem({ label, value }) {
  return (
    <div className="child-info-item">
      <p className="child-info-label">{label}</p>
      <p className="child-info-value">{value}</p>
    </div>
  );
}

