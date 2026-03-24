import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as VaccineService from "../services/vaccine-service";

export const useVaccineList = ({ page, size, search }) => {
  return useQuery({
    queryKey: ["vaccines", { page, size, search }],
    queryFn: () => VaccineService.getVaccines({ page, size, search }),
    keepPreviousData: true,
  });
};

export const useCreateVaccine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => VaccineService.createVaccine(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vaccines"] });
    },
  });
};

export const useUpdateVaccine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => VaccineService.updateVaccine(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vaccines"] });
    },
  });
};

export const useDeleteVaccine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => VaccineService.deleteVaccine(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vaccines"] });
    },
  });
};

export const useChildVaccinesRecords = ({ page, size, search }) => {
  return useQuery({
    queryKey: ["child-vaccines-records", { page, size, search }],
    queryFn: () => VaccineService.getChildVaccinesRecords({ page, size, search }),
    keepPreviousData: true,
  });
};

export const useCreateChildVaccinesRecord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => VaccineService.createChildVaccinesRecord(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["child-vaccines-records"] });
      queryClient.invalidateQueries({ queryKey: ["childVaccinations"] });
    },
  });
};

export const useUpdateChildVaccinesRecord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => VaccineService.updateChildVaccinesRecord(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["child-vaccines-records"] });
      queryClient.invalidateQueries({ queryKey: ["childVaccinations"] });
    },
  });
};

export const useDeleteChildVaccinesRecord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => VaccineService.deleteChildVaccinesRecord(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["child-vaccines-records"] });
      queryClient.invalidateQueries({ queryKey: ["childVaccinations"] });
    },
  });
};

export const useVaccinationDropdown = () => {
  return useQuery({
    queryKey: ["vaccination-dropdown"],
    queryFn: () => VaccineService.vaccinationDropdown(),
  });
};

export const useChildDropdown = () => {
  return useQuery({
    queryKey: ["child-dropdown"],
    queryFn: () => VaccineService.childDropdown(),
  });
};