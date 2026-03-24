import ApiHelper from "../../helpers/api-helper";

export const getProfileDetails = async (params) => {
  const { data } = await ApiHelper.get("/profileDetails", { params });
  return data;
};

export const updateProfile = async (body) => {
  const { data } = await ApiHelper.put("/updateProfile", body);
  return data;
};

export const changePassword = async (body) => {
  const { data } = await ApiHelper.put("/changePassword", body);
  return data;
};
