import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { RequestStatistics, RequestStatisticsParams } from "../types";

export const getRequestStatistics = async (params: RequestStatisticsParams) => {
  const response = await axios.get<Response<RequestStatistics>>(
    endpoints.requests.statistics,
    {
      params,
    }
  );

  return response.data;
};

const useRequestStatistics = (params: RequestStatisticsParams) => {
  return useQuery({
    queryKey: [queryKeys.requests.statistics, params],
    queryFn: () => getRequestStatistics(params),
    enabled: !!params.project__uuid,
  });
};

export default useRequestStatistics;
