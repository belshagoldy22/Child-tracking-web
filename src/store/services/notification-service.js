import ApiHelper from "../../helpers/api-helper";

export const getNotifications = async (page = 0, size = 10) => {
  const { data } = await ApiHelper.get("/notification", {
    params: { page, size },
  });
  return data?.data ?? data;
};

export const markNotificationRead = async (notificationId) => {
  const { data } = await ApiHelper.put(`/notification/mark-read/${notificationId}`);
  return data?.data ?? data;
};

export const markAllNotificationsRead = async () => {
  const { data } = await ApiHelper.put("/notification/mark-all-read");
  return data?.data ?? data;
};

export const deleteNotification = async (notificationId) => {
  const { data } = await ApiHelper.delete(`/notification/delete/${notificationId}`);
  return data?.data ?? data;
};

export const deleteAllReadNotifications = async () => {
  const { data } = await ApiHelper.delete("/notification/delete-all-read-message");
  return data?.data ?? data;
};

export const runNotificationScheduler = async () => {
  const { data } = await ApiHelper.post("/notification/scheduler_run");
  return data?.data ?? data;
};
