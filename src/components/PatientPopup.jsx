import React, { useState, useContext, useEffect, useMemo } from "react";
import { DarkModeContext } from "../DashboardLayout";
import "./PatientPopup.css";

function PatientAddPopup({
  isOpen,
  onClose,
  onAdd,
  onSubmit,
  initialData,
  title = "Add Patient",
  submitLabel = "Add Patient"
}) {
  const darkMode = useContext(DarkModeContext);

  const [fieldErrors, setFieldErrors] = useState({});

  const isEditMode =
    initialData?.patientId !== undefined &&
    initialData?.patientId !== null &&
    String(initialData?.patientId).trim() !== "";

  const initialState = useMemo(
    () => ({
      photo: null,
      name: "",
      patientId: "",
      age: "",
      email: "",
      contactNumber: "",
      aadhaarNumber: "",
      address: "",
      husbandName: "",
      previousChildren: "",
      DOB: "",
      admissionDate: "",
      bloodGroup: "",
      diagnosis: "",
      gravida: "",
      gestation: "",
      deliveryMode: ""
    }),
    []
  );

  const requiredMessages = useMemo(
    () => ({
      name: "Name is required",
      age: "Age is required",
      email: "Email is required",
      contactNumber: "Contact Number is required",
      aadhaarNumber: "Aadhaar Number is required",
      address: "Address is required",
      husbandName: "Husband Name is required",
      DOB: "DOB is required",
      admissionDate: "Admission Date is required",
      bloodGroup: "Blood Group is required"
    }),
    []
  );

  const emailPattern = useMemo(
    () =>
      // Simple email format check
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    []
  );

  const [formData, setFormData] = useState(() => ({
    ...initialState,
    ...(initialData ?? {})
  }));

  useEffect(() => {
    if (!isOpen) return;
    setFormData({
      ...initialState,
      ...(initialData ?? {}),
      // Never prefill file input
      photo: null
    });
  }, [isOpen, initialData, initialState]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      setFormData((prev) => ({
        ...prev,
        photo: files[0]
      }));
    } else {
      const nextValue =
        name === "contactNumber" || name === "aadhaarNumber"
          ? value
            .replace(/[^\d\s]/g, "")
            .replace(/\s+/g, " ")
            .trimStart()
          : value;

      setFieldErrors((prev) => {
        if (!prev?.[name]) return prev;
        const digitsOnly = String(nextValue ?? "").replace(/\D/g, "");
        if (digitsOnly.trim() === "") return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      });

      setFormData((prev) => ({
        ...prev,
        [name]: nextValue
      }));
    }
  };

  const resetForm = () => {
    setFormData(initialState);
    setFieldErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {};
    for (const [key, message] of Object.entries(requiredMessages)) {
      if (isEditMode && key === "patientId") continue;
      const value = formData[key];
      if (value === undefined || value === null || String(value).trim() === "") {
        nextErrors[key] = message;
      }
    }

    if (!nextErrors.email && formData.email && !emailPattern.test(formData.email)) {
      nextErrors.email = "Enter a valid email address";
    }

    if (
      !nextErrors.contactNumber &&
      formData.contactNumber &&
      !/^\d{10}$/.test(String(formData.contactNumber).replace(/\s+/g, ""))
    ) {
      nextErrors.contactNumber = "Contact Number must be 10 digits";
    }

    if (
      !nextErrors.aadhaarNumber &&
      formData.aadhaarNumber &&
      !/^\d{12}$/.test(String(formData.aadhaarNumber).replace(/\s+/g, ""))
    ) {
      nextErrors.aadhaarNumber = "Aadhar Number must be 12 digits";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    (onSubmit ?? onAdd)?.(formData);
    resetForm();
    onClose();
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleCancel}>
      <div
        className={`popup-content patient-popup ${darkMode ? "dark-mode" : "light-mode"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h3 className="popup-title">{title}</h3>
          <button className="popup-close" onClick={handleCancel}>×</button>
        </div>

        <form className="popup-form" onSubmit={handleSubmit} noValidate>


          <div className="form-field">
            <label className="form-label">
              Name <span className="required">*</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter patient name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
            {fieldErrors.name ? <div className="field-error">{fieldErrors.name}</div> : null}
          </div>

          {isEditMode && (
            <div className="form-field">
              <label className="form-label">
                Patient ID
              </label>

              <input
                type="text"
                name="patientId"
                placeholder="Enter patient ID"
                className="form-input"
                value={formData.patientId}
                readOnly
                disabled
              />

              {fieldErrors.patientId && (
                <div className="field-error">{fieldErrors.patientId}</div>
              )}
            </div>
          )}

          <div className="form-field">
            <label className="form-label">
              Age<span className="required">*</span>
            </label>
            <input
              type="number"
              name="age"
              placeholder="Enter patient age"
              className="form-input"
              value={formData.age}
              onChange={handleChange}
              required
            />
            {fieldErrors.age ? <div className="field-error">{fieldErrors.age}</div> : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Email<span className="required">*</span>
            </label>
            <input
              type="text"
              name="email"
              placeholder="Enter patient email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {fieldErrors.email ? <div className="field-error">{fieldErrors.email}</div> : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Contact Number<span className="required">*</span>
            </label>
            <input
              type="text"
              name="contactNumber"
              placeholder="Enter patient contact number"
              className="form-input"
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
            {fieldErrors.contactNumber ? (
              <div className="field-error">{fieldErrors.contactNumber}</div>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Aadhaar Number<span className="required">*</span>
            </label>
            <input
              type="text"
              name="aadhaarNumber"
              placeholder="Enter patient aadhaar number"
              className="form-input"
              value={formData.aadhaarNumber}
              onChange={handleChange}
              required
            />
            {fieldErrors.aadhaarNumber ? (
              <div className="field-error">{fieldErrors.aadhaarNumber}</div>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Address<span className="required">*</span>
            </label>
            <input
              type="text"
              name="address"
              placeholder="Enter patient Address"
              className="form-input"
              value={formData.address}
              onChange={handleChange}
              required
            />
            {fieldErrors.address ? <div className="field-error">{fieldErrors.address}</div> : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Husband Name<span className="required">*</span>
            </label>
            <input
              type="text"
              name="husbandName"
              placeholder="Enter patient Husband Name"
              className="form-input"
              value={formData.husbandName}
              onChange={handleChange}
              required
            />
            {fieldErrors.husbandName ? (
              <div className="field-error">{fieldErrors.husbandName}</div>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">

              Previous Children
            </label>
            <input
              type="number"
              name="previousChildren"
              placeholder="Enter patient previous children"
              className="form-input"
              value={formData.previousChildren}
              onChange={handleChange}
            />
            {fieldErrors.previousChildren ? (
              <div className="field-error">{fieldErrors.previousChildren}</div>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              DOB<span className="required">*</span>
            </label>
            <input
              type="date"
              name="DOB"
              className="form-input"
              value={formData.DOB}
              onChange={handleChange}
              required
            />
            {fieldErrors.DOB ? <div className="field-error">{fieldErrors.DOB}</div> : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Admission Date<span className="required">*</span>
            </label>
            <input
              type="date"
              name="admissionDate"
              placeholder="Enter patient Admission Date"
              className="form-input"
              value={formData.admissionDate}
              onChange={handleChange}
              required
            />
            {fieldErrors.admissionDate ? (
              <div className="field-error">{fieldErrors.admissionDate}</div>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">
              Blood Group<span className="required">*</span>
            </label>
            <input
              type="text"
              name="bloodGroup"
              placeholder="Enter patient blood group"
              className="form-input"
              value={formData.bloodGroup}
              onChange={handleChange}
              required
            />
            {fieldErrors.bloodGroup ? (
              <div className="field-error">{fieldErrors.bloodGroup}</div>
            ) : null}
          </div>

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

export default PatientAddPopup;