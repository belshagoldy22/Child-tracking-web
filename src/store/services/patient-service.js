import ApiHelper from "../../helpers/api-helper";

export const getPatients = async ({ page = 0, size = 10, search = "" }) => {
  const params = {
    page,
    size,
    search,
  };

  const { data } = await ApiHelper.get("/api/patient", { params });
  // API wraps the actual page object under "data"
  return data.data;
};

export const createPatient = async (payload) => {
  const { data } = await ApiHelper.post("/api/patient", payload);
  return data;
};

export const updatePatient = async (id, payload) => {
  const { data } = await ApiHelper.put(`/api/patient/${id}`, payload);
  return data;
};

export const deletePatient = async (id) => {
  const { data } = await ApiHelper.delete(`/api/patient/${id}`);
  return data;
};

export const toggleDeliveryStatus = async (id) => {
  const { data } = await ApiHelper.put(
    `/api/patient/${id}/delivery-status`,
    null
  );
  return data;
};

export const getPatientDropdown = async () => {
  const { data } = await ApiHelper.get("/api/patient/dropdown");
  return data?.data ?? data ?? [];
};

export const getPatientCheckups = async (patientId) => {
  const { data } = await ApiHelper.get(`/api/checkup/${patientId}`);
  const raw = data?.data ?? data;
  return Array.isArray(raw) ? raw : raw ? [raw] : [];
};

export const createPatientCheckup = async (payload) => {
  const { data } = await ApiHelper.post("/api/checkup", payload);
  return data?.data ?? data;
};

export const updatePatientCheckup = async (id, payload) => {
  const { data } = await ApiHelper.put(`/api/checkup/${id}`, payload);
  return data?.data ?? data;
};

export const deletePatientCheckup = async (id) => {
  const { data } = await ApiHelper.delete(`/api/checkup/${id}`);
  return data?.data ?? data;
};


