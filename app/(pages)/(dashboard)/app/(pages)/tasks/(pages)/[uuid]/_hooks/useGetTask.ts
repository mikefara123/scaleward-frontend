import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response } from "@types";
import { useQuery } from "@tanstack/react-query";
import { Task } from "@tasks/_types";
import { useProjectStore } from "@store/useProjectStore";

export const getTask = async (uuid: string) => {
  const { activeProject } = useProjectStore.getState();

  const response = await axios.get<Response<Task>>(endpoints.tasks.get(uuid), {
    params: {
      project__uuid: activeProject?.uuid,
    },
  });

  return response.data;
};

export const useGetTask = (taskUuid: string) => {
  return useQuery({
    queryKey: [queryKeys.tasks.detail, taskUuid],
    queryFn: () => getTask(taskUuid),
    enabled: !!taskUuid,
  });
};
