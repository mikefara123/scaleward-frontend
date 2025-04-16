import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { PaginatedResponse, Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Request, RequestFilters } from "../types";

export const getRequests = async (filters?: RequestFilters) => {
  const response = await axios.get<PaginatedResponse<Request>>(
    endpoints.requests.list,
    {
      params: filters,
    }
  );

  return response.data;
};

const useGetRequests = (filters?: RequestFilters) => {
  return useQuery({
    queryKey: [queryKeys.requests.list, filters],
    queryFn: () => getRequests(filters),
    enabled: !filters?.project__uuid || !!filters.project__uuid,
  });
};

export default useGetRequests;
