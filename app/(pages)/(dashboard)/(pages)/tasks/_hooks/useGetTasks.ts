import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useQuery } from "@tanstack/react-query";
import { Task, TaskFilters } from "@tasks/_types";
import { PaginatedResponse, Response, UseQueryOptions } from "@types";

export const getTasks = async (filters: TaskFilters) => {
  const response = await axios.get<Response<PaginatedResponse<Task>>>(
    endpoints.tasks.list,
    {
      params: filters,
    }
  );

  return response.data;
};

export const useGetTasks = (
  filters: TaskFilters,
  options?: UseQueryOptions<Response<PaginatedResponse<Task>>>
) => {
  return useQuery({
    queryKey: [queryKeys.tasks.list, filters],
    queryFn: () => getTasks(filters),
    enabled: !!filters.project__uuid,
    ...options,
  });
};
