import { useQuery } from "@tanstack/react-query";
import * as DashboardService from "../services/dashboard-service";

export const useDashboard = (params) => {
  return useQuery({
    queryKey: ["dashboard", params],
    queryFn: () => DashboardService.getDashboard(params),
  });
};

