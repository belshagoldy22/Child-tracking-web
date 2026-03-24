import React, { useContext, useMemo, useState, useEffect, useRef } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./AddChildVaccinationPopup.css";
import { useVaccinationDropdown, useChildDropdown } from "../store/hooks/vaccine-hook";

function ChildVaccinationRecordPopup({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  apiErrors = {},
  title = "Add Vaccination Record",
  submitLabel = "Save"
}) {
  const darkMode = useContext(DarkModeContext);
  const { data: vaccinationDropdown } = useVaccinationDropdown();
  const vaccineOptions =
    vaccinationDropdown?.data ??
    vaccinationDropdown?.content ??
    vaccinationDropdown?.items ??
    vaccinationDropdown ??
    [];
  const { data: childDropdown } = useChildDropdown();
  const childOptions =
    childDropdown?.data ??
    childDropdown?.content ??
    childDropdown?.items ??
    childDropdown ??
    [];
  console.log(childOptions);
  const requiredMessages = useMemo(
    () => ({
      childId: "Child is required",
      vaccineId: "Vaccination is required",
      scheduledDate: "Scheduled Date is required",
      vaccinatedDate: "Vaccinated Date is required"
    }),
    []
  );
  const initialState = useMemo(
    () => ({
      childId: "",
      vaccineId: "",
      scheduledDate: "",
      vaccinatedDate: "",
      status: "PENDING",
      remarks: ""
    }),
    []
  );

  const [formData, setFormData] = useState(() => ({
    ...initialState,
    ...(initialData ?? {})
  }));

  const [fieldErrors, setFieldErrors] = useState(apiErrors || {});

  const isEditMode = !!initialData?.vaccineId;
  const today = new Date().toISOString().split("T")[0];

  const prevOpenRef = useRef(false);
  useEffect(() => {
    if (isOpen && !prevOpenRef.current) {
      setFormData({
        ...initialState,
        ...(initialData ?? {})
      });
      setFieldErrors({});
    }
    prevOpenRef.current = isOpen;
  }, [isOpen, initialState, initialData]);

  useEffect(() => {
    if (!isOpen) return;
    if (apiErrors && Object.keys(apiErrors).length > 0) {
      setFieldErrors(apiErrors);
    }
  }, [apiErrors, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear API error for this field once user changes it
    setFieldErrors((prev) => {
      if (!prev?.[name]) return prev;
      if (String(value ?? "").trim() === "") return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleCancel = () => {
    setFormData(initialState);
    setFieldErrors({});
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Required field validation (show message under field)
    const nextErrors = {};
    if (!formData.childId) nextErrors.childId = requiredMessages.childId;
    if (!formData.vaccineId) nextErrors.vaccineId = requiredMessages.vaccineId;
    if (!formData.scheduledDate)
      nextErrors.scheduledDate = requiredMessages.scheduledDate;
    if (isEditMode && !formData.vaccinatedDate)
      nextErrors.vaccinatedDate = requiredMessages.vaccinatedDate;
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    try {
      // If parent returns a Promise, wait for it so we can avoid closing on API error.
      const maybePromise = onSubmit?.(formData);
      console.log(maybePromise);
      if (maybePromise && typeof maybePromise.then === "function") {
        await maybePromise;
      }
      setFormData(initialState);
      onClose();
    } catch (err) {
      // Keep popup open on error; apiErrors should be handled by the parent.
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleCancel}>
      <div
        className={`popup-content vaccination-record-popup ${darkMode ? "dark-mode" : "light-mode"
          }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="popup-header">
          <h3 className="popup-title">{title}</h3>
          <button className="popup-close" onClick={handleCancel}>
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="popup-form">

          <div className="form-field">
            <label className="form-label">Child</label>

            <select
              name="childId"
              value={formData.childId}
              onChange={handleChange}
              className="form-input"
              disabled={isEditMode}
            >
              <option value="">Select Child</option>

              {Array.isArray(childOptions) &&
                childOptions.map((c) => (
                  <option key={c.childId} value={c.childId}>
                    {c.childName ?? c.name}
                  </option>
                ))}
            </select>
            {fieldErrors?.childId ? (
              <div className="field-error">{fieldErrors.childId}</div>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Vaccination <span className="required">*</span>
            </label>
            <select
              name="vaccineId"
              value={formData.vaccineId}
              onChange={handleChange}
              className="form-input"
              required
              disabled={isEditMode}
            >
              <option value="">Select Vaccination</option>
              {Array.isArray(vaccineOptions) &&
                vaccineOptions.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.vaccineName ?? v.name ?? v.vaccineName}
                  </option>
                ))}
            </select>
            {fieldErrors?.vaccineId ? (
              <div className="field-error">{fieldErrors.vaccineId}</div>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Scheduled Date <span className="required">*</span>
            </label>
            <input
              type="date"
              name="scheduledDate"
              value={formData.scheduledDate}
              onChange={handleChange}
              className="form-input"
              required
              min={today}
              disabled={isEditMode}
            />
            {fieldErrors?.scheduledDate ? (
              <div className="field-error">{fieldErrors.scheduledDate}</div>
            ) : null}
          </div>

          {isEditMode && (
            <div className="form-field">
              <label className="form-label">Vaccinated Date<span className="required">*</span></label>
              <input
                type="date"
                name="vaccinatedDate"
                value={formData.vaccinatedDate || ""}
                onChange={handleChange}
                className="form-input"
                required
                min={today}
              />
              {fieldErrors?.vaccinatedDate ? (
                <div className="field-error">{fieldErrors.vaccinatedDate}</div>
              ) : null}
            </div>
          )}

          <div className="form-field form-span-2">
            <label className="form-label">Remarks</label>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              className="form-input form-textarea"
              placeholder="Enter remarks"
            />
          </div>

          {/* Actions */}
          <div className="popup-actions">
            <button
              type="button"
              className="popup-btn cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button type="submit" className="popup-btn submit-btn">
              {submitLabel}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default ChildVaccinationRecordPopup;