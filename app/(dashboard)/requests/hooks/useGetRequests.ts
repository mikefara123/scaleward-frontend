import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { PaginatedResponse, Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Request, RequestFilters } from "../types";

const convertFiltersToQueryParams = (filters?: RequestFilters) => {
  if (!filters) return {};

  return Object.fromEntries(
    Object.entries(filters)
      .filter(([_, value]) => value !== undefined)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return [key, value.join(",")];
        }
        return [key, value];
      })
  );
};

export const getRequests = async (filters?: RequestFilters) => {
  console.log(convertFiltersToQueryParams(filters));

  const response = await axios.get<Response<PaginatedResponse<Request>>>(
    endpoints.requests.list,
    {
      params: convertFiltersToQueryParams(filters),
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
