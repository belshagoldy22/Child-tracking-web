import React, { useState, useContext } from "react";
import "./style.css";
import { DarkModeContext } from "../../DashboardLayout";
import VaccinationPopup from "../../components/VaccinationAddPopup";
import ChildVaccinationRecordPopup from "../../components/AddChildVaccinationPopup";
import { FaEdit, FaTrash } from "react-icons/fa";
import DeletePopup from "../../components/DeletePopup";
import CommonPagination from "../../components/CommonPagination";
import { message } from "antd";
import {
  useVaccineList,
  useCreateVaccine,
  useUpdateVaccine,
  useDeleteVaccine,
  useChildVaccinesRecords,
  useCreateChildVaccinesRecord,
  useUpdateChildVaccinesRecord,
  useDeleteChildVaccinesRecord,
} from "../../store/hooks/vaccine-hook";

function Vaccination() {
  const darkMode = useContext(DarkModeContext);

  const [activeTab, setActiveTab] = useState("list");
  const [search, setSearch] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [showRecordPopup, setShowRecordPopup] = useState(false);

  const [showDelete, setShowDelete] = useState(false);
  const [selectedVaccine, setSelectedVaccine] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [childRecordApiErrors, setChildRecordApiErrors] = useState({});

  const { data, isLoading, isError, error } = useVaccineList({
    page: currentPage - 1,
    size: itemsPerPage,
    search,
  });

  const createVaccineMutation = useCreateVaccine();
  const updateVaccineMutation = useUpdateVaccine();
  const deleteVaccineMutation = useDeleteVaccine();
  const { data: childVaccinesRecords, isLoading: isChildVaccinesRecordsLoading, isError: isChildVaccinesRecordsError, error: childVaccinesRecordsError } = useChildVaccinesRecords({
    page: currentPage - 1,
    size: itemsPerPage,
    search,
  });

  const vaccineList = data?.content ?? [];
  const childRecordsList = childVaccinesRecords?.content ?? [];
  const currentData = activeTab === "list" ? vaccineList : childRecordsList;

  const vaccineTotalItems = data?.totalElements ?? vaccineList.length;
  const childTotalItems = childVaccinesRecords?.totalElements ?? childRecordsList.length;
  const totalItems = activeTab === "list" ? vaccineTotalItems : childTotalItems;

  // const filteredData = currentData.filter((row) =>
  //   Object.values(row).some((val) =>
  //     String(val).toLowerCase().includes(search.toLowerCase())
  //   )
  // );

  const handleAddOrEditVaccine = (formData) => {
    const payload = {
      code: formData.code,
      vaccineName: formData.vaccineName,
      description: formData.description,
      duration: formData.duration,
      status: formData.status === "ACTIVE",
    };

    if (selectedVaccine) {
      updateVaccineMutation.mutate(
        { id: selectedVaccine.id, payload },
        {
          onSuccess: (response) => {
            if (response?.message) {
              message.success(response.message);
            }
            setShowPopup(false);
            setSelectedVaccine(null);
          },
        }
      );
    } else {
      createVaccineMutation.mutate(payload, {
        onSuccess: (response) => {
          if (response?.message) {
            message.success(response.message);
          }
          setShowPopup(false);
        },
      });
    }
  };

  const createChildRecordMutation = useCreateChildVaccinesRecord();
  const updateChildRecordMutation = useUpdateChildVaccinesRecord();
  const deleteChildRecordMutation = useDeleteChildVaccinesRecord();

  const handleAddOrEditChildRecord = async (formData) => {
    setChildRecordApiErrors({});

    if (selectedRecord) {
      const payload = {
        childId: Number(formData.childId) || 0,
        vaccineId: Number(formData.vaccineId) || 0,
        scheduledDate: formData.scheduledDate,
        vaccinatedDate: formData.vaccinatedDate || null,
        status: "COMPLETED",
        remarks: formData.remarks,
      };

      try {
        const response = await updateChildRecordMutation.mutateAsync({
          id: selectedRecord.id,
          payload,
        });
        if (response?.message) message.success(response.message);
        setSelectedRecord(null);
        setChildRecordApiErrors({});
      } catch (err) {
        const errorMessages = err?.data?.errorMessages || err?.errorMessages;
        const duplicate = errorMessages?.duplicate;
        const msg = Array.isArray(duplicate) ? duplicate[0] : undefined;
        setChildRecordApiErrors(msg ? { vaccineId: msg } : {});
        throw err;
      }
    } else {
      const payload = {
        childId: Number(formData.childId) || 0,
        vaccineId: Number(formData.vaccineId) || 0,
        scheduledDate: formData.scheduledDate,
        remarks: formData.remarks,
      };

      try {
        const response = await createChildRecordMutation.mutateAsync(payload);
        if (response?.message) message.success(response.message);
        setSelectedRecord(null);
        setChildRecordApiErrors({});
      } catch (err) {
        const errorMessages = err?.data?.errorMessages || err?.errorMessages;
        const duplicate = errorMessages?.duplicate;
        const msg = Array.isArray(duplicate) ? duplicate[0] : undefined;
        setChildRecordApiErrors(msg ? { vaccineId: msg } : {});
        throw err;
      }
    }
  };

  const handleDeleteChildRecord = () => {
    if (!selectedRecord) return;

    deleteChildRecordMutation.mutate(selectedRecord.id, {
      onSuccess: (response) => {
        if (response?.message) message.success(response.message);
        setShowDelete(false);
        setSelectedRecord(null);
      },
    });
  };

  const tableIsLoading = activeTab === "list" ? isLoading : isChildVaccinesRecordsLoading;
  const tableIsError = activeTab === "list" ? isError : isChildVaccinesRecordsError;
  const tableErrorMessage =
    activeTab === "list" ? error?.message : childVaccinesRecordsError?.message;

  const handleDeleteVaccine = () => {
    if (!selectedVaccine) return;

    deleteVaccineMutation.mutate(selectedVaccine.id, {
      onSuccess: (response) => {
        if (response?.message) {
          message.success(response.message);
        }
        setShowDelete(false);
        setSelectedVaccine(null);
      },
    });
  };

  return (
    <div className={`vaccination-page ${darkMode ? "dark-mode" : "light-mode"}`}>

      {/* Tabs */}
      <div className="tab-container">
        <div
          className={`tab-item ${activeTab === "list" ? "active" : ""}`}
          onClick={() => setActiveTab("list")}
        >
          Vaccination List
        </div>

        <div
          className={`tab-item ${activeTab === "status" ? "active" : ""}`}
          onClick={() => setActiveTab("status")}
        >
          Child Vaccination Records
        </div>
      </div>

      {/* Add Buttons */}
      {activeTab === "list" && (
        <div className="vaccination-list-header">
          <button onClick={() => setShowPopup(true)} className="add-vaccination-btn-main">
            + Add Vaccine
          </button>
        </div>
      )}

      {activeTab === "status" && (
        <div className="vaccination-list-header">
          <button
            onClick={() => {
              setSelectedRecord(null);
              setShowRecordPopup(true);
            }}
            className="add-vaccination-btn-main"
          >
            + Add Vaccination Record
          </button>
        </div>
      )}

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search vaccination..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />
      </div>

      {/* Table */}
      <div className="vaccination-table-container">
        <table className="vaccination-table">
          <thead>
            {activeTab === "list" ? (
              <tr>
                {/* <th>ID</th> */}
                <th>Code</th>
                <th>Vaccine Name</th>
                <th>Description</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            ) : (
              <tr>
                <th>Child Name</th>
                <th>Vaccine</th>
                <th>Scheduled Date</th>
                <th>Status</th>
                <th>Remarks</th>
                <th>Vaccinated Date</th>
                <th>Action</th>
              </tr>
            )}
          </thead>

          <tbody>
            {tableIsLoading && (
              <tr>
                <td colSpan={7} className="no-data">
                  {activeTab === "list"
                    ? "Loading vaccinations..."
                    : "Loading child vaccination records..."}
                </td>
              </tr>
            )}
            {tableIsError && (
              <tr>
                <td colSpan={7} className="no-data">
                  {tableErrorMessage || "Failed to load records"}
                </td>
              </tr>
            )}
            {!tableIsLoading &&
              !tableIsError &&
              currentData.length > 0 &&
              currentData.map((row) =>
                activeTab === "list" ? (
                  <tr key={row.id}>
                    {/* <td>{row.id}</td> */}
                    <td style={{ whiteSpace: 'nowrap' }}>{row.code}</td>
                    <td>{row.vaccineName}</td>
                    <td>{row.description}</td>
                    <td>{row.duration}</td>
                    <td>
                      <span
                        className={
                          row.status
                            ? "vaccine-status completed"
                            : "vaccine-status pending"
                        }
                      >
                        {row.status ? "ACTIVE" : "INACTIVE"}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="action-btn edit-btn"
                          onClick={() => {
                            setSelectedVaccine(row);
                            setShowPopup(true);
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="action-btn delete-btn"
                          onClick={() => {
                            setSelectedVaccine(row);
                            setShowDelete(true);
                          }}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  <tr key={row.id}>
                    <td>{row.child ?? row.childName ?? row.childId}</td>
                    <td>{row.vaccine ?? row.vaccineName ?? row.vaccineId}</td>
                    <td>{row.scheduledDate}</td>
                    <td>
                      <span
                        className={
                          row.status === "COMPLETED"
                            ? "vaccine-status completed"
                            : "vaccine-status pending"
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                    <td>{row.remarks}</td>
                    <td>{row.vaccinatedDate || "-"}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="action-btn edit-btn"
                          onClick={() => {
                            setSelectedRecord(row);
                            setChildRecordApiErrors({});
                            setShowRecordPopup(true);
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="action-btn delete-btn"
                          onClick={() => {
                            setSelectedRecord(row);
                            setChildRecordApiErrors({});
                            setShowDelete(true);
                          }}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            {!tableIsLoading && !tableIsError && currentData.length === 0 && (
              <tr>
                <td colSpan={7} className="no-data">
                  {activeTab === "list"
                    ? "No vaccination records found"
                    : "No child vaccination records found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <CommonPagination
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
      />

      {/* Popups */}
      <VaccinationPopup
        isOpen={showPopup}
        onClose={() => {
          setShowPopup(false);
          setSelectedVaccine(null);
        }}
        onSubmit={handleAddOrEditVaccine}
        initialData={
          selectedVaccine
            ? {
              ...selectedVaccine,
              status: selectedVaccine.status ? "ACTIVE" : "INACTIVE",
            }
            : null
        }
        title={selectedVaccine ? "Edit Vaccine" : "Add Vaccine"}
        submitLabel={selectedVaccine ? "Update" : "Save"}
      />

      <ChildVaccinationRecordPopup
        isOpen={showRecordPopup}
        onClose={() => {
          setShowRecordPopup(false);
          setChildRecordApiErrors({});
        }}
        onSubmit={handleAddOrEditChildRecord}
        apiErrors={childRecordApiErrors}
        initialData={
          selectedRecord
            ? {
              childId: selectedRecord.childId ?? selectedRecord.child?.id ?? "",
              vaccineId:
                selectedRecord.vaccineId ?? selectedRecord.vaccine?.id ?? "",
              scheduledDate: selectedRecord.scheduledDate ?? "",
              vaccinatedDate: selectedRecord.vaccinatedDate ?? "",
              status: selectedRecord.status ?? "PENDING",
              remarks: selectedRecord.remarks ?? "",
            }
            : null
        }
        title={selectedRecord ? "Edit Vaccinated Record" : "Add Vaccination Record"}
        submitLabel={selectedRecord ? "Update" : "Save"}
      />

      {/* ✅ Dynamic Delete Popup */}
      <DeletePopup
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onDelete={() => {
          if (activeTab === "list") {
            handleDeleteVaccine();
          } else {
            handleDeleteChildRecord();
          }
        }}
        title={activeTab === "list" ? "Delete Vaccine" : "Delete Record"}
        name={
          activeTab === "list"
            ? selectedVaccine?.vaccineName
            : selectedRecord?.child ?? selectedRecord?.childName ?? selectedRecord?.childId
        }
        message={
          activeTab === "list"
            ? "Are you sure you want to delete this vaccine?"
            : "Are you sure you want to delete this vaccination record?"
        }
      />
    </div>
  );
}

export default Vaccination;