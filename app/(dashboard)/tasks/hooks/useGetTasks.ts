import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { PaginatedResponse, Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Task, TaskFilters } from "../types";

export const getTasks = async (filters: TaskFilters) => {
  const response = await axios.get<Response<PaginatedResponse<Task>>>(
    endpoints.tasks.list,
    {
      params: filters,
    }
  );

  return response.data;
};

const useGetTasks = (filters: TaskFilters) => {
  return useQuery({
    queryKey: [queryKeys.tasks.list, filters],
    queryFn: () => getTasks(filters),
    enabled: !!filters.project__uuid,
  });
};

export default useGetTasks;
