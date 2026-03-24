import ApiHelper from "../../helpers/api-helper";

export const getVaccines = async ({ page = 0, size = 10, search = "" }) => {
  const params = {
    page,
    size,
    search,
  };

  const { data } = await ApiHelper.get("/api/vaccine", { params });
  return data.data;
};

export const createVaccine = async (payload) => {
  const { data } = await ApiHelper.post("/api/vaccine", payload);
  return data;
};

export const updateVaccine = async (id, payload) => {
  const { data } = await ApiHelper.put(`/api/vaccine/${id}`, payload);
  return data;
};

export const deleteVaccine = async (id) => {
  const { data } = await ApiHelper.delete(`/api/vaccine/${id}`);
  return data;
};

export const getChildVaccinesRecords = async ({ page = 0, size = 10, search = "" }) => {
  const params = {
    page,
    size,
    search,
  };

  const { data } = await ApiHelper.get("/api/vaccination", { params });
  return data.data;
};

export const createChildVaccinesRecord = async (payload) => {
  const { data } = await ApiHelper.post("/api/vaccination/appointment", payload);
  return data;
};

export const updateChildVaccinesRecord = async (id, payload) => {
  const { data } = await ApiHelper.put(`/api/vaccination/${id}`, payload);
  return data;
};

export const deleteChildVaccinesRecord = async (id) => {
  const { data } = await ApiHelper.delete(`/api/vaccination/${id}`);
  return data;
};

export const vaccinationDropdown = async () => {
  const { data } = await ApiHelper.get("/api/vaccine/dropdown");
  return data;
};

export const childDropdown = async () => {
  const { data } = await ApiHelper.get("/child/drop-down");
  return data;
};