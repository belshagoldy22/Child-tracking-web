import ApiHelper from "../../helpers/api-helper";

export const getDashboard = async (params) => {
  const { data } = await ApiHelper.get("/dashboard", { params });
  return data;
};

