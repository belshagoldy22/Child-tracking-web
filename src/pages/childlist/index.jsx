import React, { useState, useContext, useEffect } from "react";
import { FaEye, FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { DarkModeContext } from "../../DashboardLayout";
import ChildAddPopup from "../../components/ChildAddPopup";
import EditChildPopup from "../../components/EditChildPopup";
import DeleteChildPopup from "../../components/DeleteChildPopup";
import Pagination from "../../components/CommonPagination";
import { useChildrenList, useCreateChild, useUpdateChild, useDeleteChild } from "../../store/hooks/child-hook";
import "./style.css";

export default function ChildList() {
  const darkMode = useContext(DarkModeContext);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false);
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState(null);

  // ✅ Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data, isLoading, isError, error } = useChildrenList({
    page: currentPage - 1,
    size: itemsPerPage,
    search,
  });
  const createChildMutation = useCreateChild();
  const updateChildMutation = useUpdateChild();
  const deleteChildMutation = useDeleteChild();

  const children = data?.content ?? [];
  const totalItems = data?.totalElements ?? children.length;

  // ✅ Add Child
  const handleAddChild = (form) => {
    const payload = {
      name: form.name,
      gender: form.gender,
      dateOfBirth: form.dateOfBirth,
      bloodGroup: form.bloodGroup,
      patientId: form.patientId,
      motherName: form.motherName,
      deliveryMode: form.deliveryMode,
      gestationWeeks: Number(form.gestationWeeks) || 0,
      gravida: form.gravida,
      diagnosis: form.diagnosis,
    };
    createChildMutation.mutate(payload, {
      onSuccess: () => {
        setIsPopupOpen(false);
      },
    });
  };

  // ✅ Edit
  const handleEditChild = (child) => {
    setSelectedChild(child);
    setIsEditPopupOpen(true);
  };

  const handleSaveChild = (updatedChild) => {
    const id = updatedChild.childId ?? updatedChild.id;
    const payload = {
      name: updatedChild.name ?? updatedChild.childName,
      gender: updatedChild.gender,
      dateOfBirth: updatedChild.dateOfBirth,
      bloodGroup: updatedChild.bloodGroup,
      patientId: updatedChild.patientId,
      motherName: updatedChild.motherName,
      deliveryMode: updatedChild.deliveryMode,
      gestationWeeks: Number(updatedChild.gestationWeeks) || 0,
      gravida: updatedChild.gravida,
      diagnosis: updatedChild.diagnosis,
    };
    updateChildMutation.mutate(
      { id, payload },
      {
        onSuccess: () => {
          setIsEditPopupOpen(false);
          setSelectedChild(null);
        },
      }
    );
  };

  // ✅ Delete
  const handleDeleteClick = (child) => {
    setSelectedChild(child);
    setIsDeletePopupOpen(true);
  };

  const confirmDeleteChild = () => {
    if (!selectedChild) return;
    const id = selectedChild.childId ?? selectedChild.id;
    deleteChildMutation.mutate(id, {
      onSuccess: () => {
        setIsDeletePopupOpen(false);
        setSelectedChild(null);
      },
    });
  };

  // ✅ Reset page on search
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return (
    <div className={`child-list-page ${darkMode ? "dark-mode" : "light-mode"}`}>

      {/* Header */}
      <div className="child-list-header">
        <button
          className="add-child-btn-main"
          onClick={() => setIsPopupOpen(true)}
        >
          <FaPlus className="add-icon" />
          Add Child
        </button>
      </div>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search child..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Table */}
      <div className="child-table-container">
        <table className="child-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Gender</th>
              <th>D.O.B</th>
              <th>Mother ID</th>
              <th>Mother Name</th>
              <th>Delivery Mode</th>
              <th>Gestation Weeks</th>
              <th>Diagnosis</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan="9" className="no-data">
                  Loading child records...
                </td>
              </tr>
            )}

            {isError && (
              <tr>
                <td colSpan="9" className="no-data" style={{ color: "red" }}>
                  {error?.message || "Failed to load child records"}
                </td>
              </tr>
            )}

            {!isLoading && !isError && children.length > 0 ? (
              children.map((child) => (
                <tr key={child.uuid ?? child.childId}>
                  <td>{child.childName ?? child.name}</td>
                  <td>{child.gender || "—"}</td>
                  <td>{child.dateOfBirth || "—"}</td>
                  <td>{child.patientId || "—"}</td>
                  <td>{child.motherName || "—"}</td>
                  <td>{child.deliveryMode || "—"}</td>
                  <td>{child.gestationWeeks || "—"}</td>
                  <td>{child.diagnosis || "—"}</td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view-btn"
                        onClick={() =>
                          navigate("/home/child", { state: { child } })
                        }
                      >
                        <FaEye />
                      </button>

                      <button
                        className="action-btn edit-btn"
                        onClick={() => handleEditChild(child)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="action-btn delete-btn"
                        onClick={() => handleDeleteClick(child)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              !isLoading &&
              !isError && (
                <tr>
                  <td colSpan="9" className="no-data">
                    No child records found
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination */}
      <Pagination
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {/* Popups */}
      <ChildAddPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onAdd={handleAddChild}
      />

      <EditChildPopup
        isOpen={isEditPopupOpen}
        onClose={() => {
          setIsEditPopupOpen(false);
          setSelectedChild(null);
        }}
        onSave={handleSaveChild}
        child={selectedChild}
      />

      <DeleteChildPopup
        isOpen={isDeletePopupOpen}
        onClose={() => {
          setIsDeletePopupOpen(false);
          setSelectedChild(null);
        }}
        onDelete={confirmDeleteChild}
        childName={selectedChild?.childName ?? selectedChild?.name}
      />
    </div>
  );
}