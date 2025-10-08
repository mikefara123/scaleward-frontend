import { useQuery } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response } from "@types";
import { RequestStatistics, RequestStatisticsParams } from "../_types";
import { useProjectStore } from "@/app/_store/useProjectStore";

export const getRequestStatistics = async (params: RequestStatisticsParams) => {
  const response = await axios.get<Response<RequestStatistics>>(
    endpoints.requests.statistics,
    {
      params,
    }
  );

  return response.data;
};

export const useRequestStatistics = (params?: RequestStatisticsParams) => {
  const { activeProject } = useProjectStore();
  const finalParams = {
    project__uuid: params?.project__uuid ?? activeProject?.uuid ?? "",
  };

  return useQuery({
    queryKey: [queryKeys.requests.statistics, finalParams],
    queryFn: () => getRequestStatistics(finalParams),
    enabled: !!finalParams.project__uuid,
  });
};
