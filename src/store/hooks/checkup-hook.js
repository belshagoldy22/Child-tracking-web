import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as CheckupService from "../services/checkup-service";

export const useChildCheckups = (childId) => {
  return useQuery({
    queryKey: ["childCheckups", childId],
    queryFn: () => CheckupService.getChildCheckups(childId),
    enabled: !!childId,
  });
};

export const useCreateChildCheckup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => CheckupService.createChildCheckup(payload),
    onSuccess: (_, variables) => {
      if (variables.childId != null) {
        queryClient.invalidateQueries({ queryKey: ["childCheckups", variables.childId] });
      }
      queryClient.invalidateQueries({ queryKey: ["childCheckups"] });
    },
  });
};

export const useUpdateChildCheckup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => CheckupService.updateChildCheckup(id, payload),
    onSuccess: (_, variables) => {
      if (variables.childId != null) {
        queryClient.invalidateQueries({ queryKey: ["childCheckups", variables.childId] });
      }
      queryClient.invalidateQueries({ queryKey: ["childCheckups"] });
    },
  });
};

export const useDeleteChildCheckup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => CheckupService.deleteChildCheckup(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["childCheckups"] });
    },
  });
};
