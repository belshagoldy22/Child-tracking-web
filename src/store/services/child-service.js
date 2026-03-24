import ApiHelper from "../../helpers/api-helper";

export const getChildren = async ({ page = 0, size = 10, search = "" }) => {
  const params = { page, size, search };
  const { data } = await ApiHelper.get("/child", { params });

  // API wraps the page object under "data"
  return data.data;
};

export const createChild = async (payload) => {
  const { data } = await ApiHelper.post("/child", payload);
  return data;
};

export const updateChild = async (id, payload) => {
  const { data } = await ApiHelper.put(`/child/${id}`, payload);
  return data;
};

export const deleteChild = async (id) => {
  const { data } = await ApiHelper.delete(`/child/${id}`);
  return data;
};
