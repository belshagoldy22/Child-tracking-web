import ApiHelper from "../../helpers/api-helper";

/**
 * GET /api/vaccination/child/{childId} - fetch vaccinations for a child
 */
export const getChildVaccinations = async (childId) => {
  const { data } = await ApiHelper.get(`/api/vaccination/child/${childId}`);
  const raw = data?.data ?? data;
  return Array.isArray(raw) ? raw : raw ? [raw] : [];
};

/**
 * POST /api/vaccination/appointment - create vaccination appointment
 */
export const createVaccinationAppointment = async (payload) => {
  const { data } = await ApiHelper.post("/api/vaccination/appointment", payload);
  return data;
};

/**
 * PUT /api/vaccination/{id} - update vaccination (status, vaccinatedDate, remarks)
 */
export const updateVaccination = async (id, payload) => {
  const { data } = await ApiHelper.put(`/api/vaccination/${id}`, payload);
  return data;
};

/**
 * DELETE /api/vaccination/{id} - delete vaccination record
 */
export const deleteVaccination = async (id) => {
  const { data } = await ApiHelper.delete(`/api/vaccination/${id}`);
  return data;
};
