import { useQuery } from "@tanstack/react-query";
import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import {
  RequestStatistics,
  RequestStatisticsParams,
} from "@/dashboard/requests/types";

export const getRequestStatistics = async (params: RequestStatisticsParams) => {
  const response = await axios.get<Response<RequestStatistics>>(
    endpoints.requests.statistics,
    {
      params,
    }
  );

  return response.data;
};

export const useRequestStatistics = (params: RequestStatisticsParams) => {
  return useQuery({
    queryKey: [queryKeys.requests.statistics, params],
    queryFn: () => getRequestStatistics(params),
    enabled: !!params.project__uuid,
  });
};
