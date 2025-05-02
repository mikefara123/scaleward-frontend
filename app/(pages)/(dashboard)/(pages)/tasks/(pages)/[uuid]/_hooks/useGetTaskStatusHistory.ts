import { useQuery } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response } from "@types";
import { useProjectStore } from "@store/useProjectStore";
import { TaskStatusHistory } from "../_types";

export const getTaskStatusHistory = async (taskUuid: string) => {
  const { activeProject } = useProjectStore.getState();

  const response = await axios.get<Response<TaskStatusHistory[]>>(
    endpoints.taskStatusHistory.list,
    {
      params: {
        task_uuid: taskUuid,
        project__uuid: activeProject?.uuid,
      },
    }
  );

  return response.data;
};

export const useGetTaskStatusHistory = (taskUuid: string) => {
  return useQuery({
    queryKey: [queryKeys.tasks.detail, taskUuid, "status-history"],
    queryFn: () => getTaskStatusHistory(taskUuid),
    enabled: !!taskUuid,
  });
};
