import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as ProfileService from "../services/profile-service";

export const useProfileDetails = (params) => {
  return useQuery({
    queryKey: ["profileDetails", params],
    queryFn: () => ProfileService.getProfileDetails(params),
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body) => ProfileService.updateProfile(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profileDetails"] });
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: (body) => ProfileService.changePassword(body),
  });
};

