import ApiHelper from "../../helpers/api-helper";

/**
 * GET /child/checkup/{childId} - fetch checkups for a child
 */
export const getChildCheckups = async (childId) => {
  const { data } = await ApiHelper.get(`/child/checkup/${childId}`);
  const raw = data?.data ?? data;
  return Array.isArray(raw) ? raw : raw ? [raw] : [];
};

/**
 * POST /child/checkup - create a child checkup
 */
export const createChildCheckup = async (payload) => {
  const { data } = await ApiHelper.post("/child/checkup", payload);
  return data?.data ?? data;
};

/**
 * PUT /child/checkup/{id} - update a child checkup
 */
export const updateChildCheckup = async (id, payload) => {
  const { data } = await ApiHelper.put(`/child/checkup/${id}`, payload);
  return data?.data ?? data;
};

/**
 * DELETE /child/checkup/{id} - delete a child checkup
 */
export const deleteChildCheckup = async (id) => {
  const { data } = await ApiHelper.delete(`/child/checkup/${id}`);
  return data?.data ?? data;
};
