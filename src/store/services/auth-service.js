import ApiHelper from '../../helpers/api-helper';

export const signIn = async (params) => {
  const { data } = await ApiHelper.post("/login", params);
  return data;
};

