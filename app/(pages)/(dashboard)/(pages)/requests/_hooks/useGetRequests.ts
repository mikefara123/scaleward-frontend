import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useQuery } from "@tanstack/react-query";
import { PaginatedResponse, Response, UseQueryOptions } from "@types";
import { Request, RequestFilters } from "../_types";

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
  const response = await axios.get<Response<PaginatedResponse<Request>>>(
    endpoints.requests.list,
    {
      params: convertFiltersToQueryParams(filters),
    }
  );

  return response.data;
};

export const useGetRequests = (
  filters?: RequestFilters,
  options?: UseQueryOptions<Response<PaginatedResponse<Request>>>
) => {
  return useQuery({
    queryKey: [queryKeys.requests.list, filters],
    queryFn: () => getRequests(filters),
    enabled: !!filters?.project__uuid,
    ...options,
  });
};
