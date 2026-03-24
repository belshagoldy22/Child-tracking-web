import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as NotificationService from "../services/notification-service";

export const useNotifications = (page = 0, size = 10, enabled = true) => {
  return useQuery({
    queryKey: ["notifications", page, size],
    queryFn: () => NotificationService.getNotifications(page, size),
    enabled,
    refetchInterval: 60000,
  });
};

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (notificationId) => NotificationService.markNotificationRead(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

export const useMarkAllNotificationsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => NotificationService.markAllNotificationsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (notificationId) => NotificationService.deleteNotification(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

export const useDeleteAllReadNotifications = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => NotificationService.deleteAllReadNotifications(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

export const useRunNotificationScheduler = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => NotificationService.runNotificationScheduler(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};
