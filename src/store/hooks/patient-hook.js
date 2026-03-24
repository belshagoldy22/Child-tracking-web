import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as PatientService from "../services/patient-service";

export const usePatientsList = ({ page, size, search }) => {
  return useQuery({
    queryKey: ["patients", { page, size, search }],
    queryFn: () => PatientService.getPatients({ page, size, search }),
    keepPreviousData: true,
  });
};

export const useCreatePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => PatientService.createPatient(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
};

export const useUpdatePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => PatientService.updatePatient(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
};

export const useDeletePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => PatientService.deletePatient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
};

export const useToggleDeliveryStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => PatientService.toggleDeliveryStatus(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
};

export const usePatientDropdown = () => {
  return useQuery({
    queryKey: ["patientDropdown"],
    queryFn: () => PatientService.getPatientDropdown(),
  });
};

export const usePatientCheckups = (patientId) => {
  return useQuery({
    queryKey: ["patientCheckups", patientId],
    queryFn: () => PatientService.getPatientCheckups(patientId),
    enabled: !!patientId,
  });
};

export const useCreatePatientCheckup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => PatientService.createPatientCheckup(payload),
    onSuccess: (_, variables) => {
      if (variables.patientId != null) {
        queryClient.invalidateQueries({ queryKey: ["patientCheckups", variables.patientId] });
      }
      queryClient.invalidateQueries({ queryKey: ["patientCheckups"] });
    },
  });
};

export const useUpdatePatientCheckup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => PatientService.updatePatientCheckup(id, payload),
    onSuccess: (_, variables) => {
      if (variables.payload?.patientId != null) {
        queryClient.invalidateQueries({ queryKey: ["patientCheckups", variables.payload.patientId] });
      }
      queryClient.invalidateQueries({ queryKey: ["patientCheckups"] });
    },
  });
};

export const useDeletePatientCheckup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => PatientService.deletePatientCheckup(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patientCheckups"] });
    },
  });
};

