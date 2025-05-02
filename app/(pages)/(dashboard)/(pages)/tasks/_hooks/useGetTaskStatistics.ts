import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response, Status } from "@types";
import { useQuery } from "@tanstack/react-query";

type Params = {
  project__uuid: string;
};

type TaskStatistics = Record<Status, number>;

export const getTaskStatistics = async (params: Params) => {
  const response = await axios.get<Response<TaskStatistics>>(
    endpoints.tasks.statistics,
    {
      params,
    }
  );

  return response.data;
};

export const useGetTaskStatistics = (params: Params) => {
  return useQuery({
    queryKey: [queryKeys.tasks.statistics, params],
    queryFn: () => getTaskStatistics(params),
    enabled: !!params.project__uuid,
  });
};
