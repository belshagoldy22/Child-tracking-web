import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as VaccinationService from "../services/vaccination-service";

export const useChildVaccinations = (childId) => {
  return useQuery({
    queryKey: ["childVaccinations", childId],
    queryFn: () => VaccinationService.getChildVaccinations(childId),
    enabled: !!childId,
  });
};

export const useCreateVaccinationAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => VaccinationService.createVaccinationAppointment(payload),
    onSuccess: (_, variables) => {
      if (variables.childId != null) {
        queryClient.invalidateQueries({ queryKey: ["childVaccinations", variables.childId] });
      }
      queryClient.invalidateQueries({ queryKey: ["childVaccinations"] });
      queryClient.invalidateQueries({ queryKey: ["child-vaccines-records"] });
    },
  });
};

export const useUpdateVaccination = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => VaccinationService.updateVaccination(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["childVaccinations"] });
      queryClient.invalidateQueries({ queryKey: ["child-vaccines-records"] });
    },
  });
};

export const useDeleteVaccination = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => VaccinationService.deleteVaccination(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["childVaccinations"] });
      queryClient.invalidateQueries({ queryKey: ["child-vaccines-records"] });
    },
  });
};
