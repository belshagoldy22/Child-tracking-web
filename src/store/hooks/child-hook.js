import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as ChildService from "../services/child-service";

export const useChildrenList = ({ page, size, search }) => {
  return useQuery({
    queryKey: ["children", { page, size, search }],
    queryFn: () => ChildService.getChildren({ page, size, search }),
    keepPreviousData: true,
  });
};

export const useCreateChild = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => ChildService.createChild(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["children"] });
    },
  });
};

export const useUpdateChild = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => ChildService.updateChild(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["children"] });
    },
  });
};

export const useDeleteChild = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => ChildService.deleteChild(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["children"] });
    },
  });
};
