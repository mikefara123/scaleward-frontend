import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { getQueryClient } from "@services/get-query-client";
import { Response } from "@types";
import { CreateTaskInput, Task } from "@tasks/_types";
import { useProjectStore } from "@store/useProjectStore";
import { toast } from "sonner";
import { AxiosError } from "axios";
const formatTaskData = (data: Omit<CreateTaskInput, "project__uuid">) => {
  return Object.entries(data).reduce((acc, [key, value]) => {
    // Skip undefined values
    if (value === undefined || value === null) return acc;

    // Include all other values
    return { ...acc, [key]: value };
  }, {});
};

export const createTask = async ({
  project__uuid,
  request_uuid,
  ...data
}: CreateTaskInput): Promise<Response<Task>> => {
  const response = await axios.post<Response<Task>>(
    endpoints.tasks.create,
    formatTaskData(data),
    {
      params: {
        project__uuid: project__uuid,
        request_uuid: request_uuid,
      },
    }
  );

  return response.data;
};

export const useCreateTask = () => {
  const queryClient = getQueryClient();
  const { activeProject } = useProjectStore();

  return useMutation({
    mutationFn: (data: CreateTaskInput) =>
      createTask({ ...data, project__uuid: activeProject?.uuid }),
    onSuccess: () => {
      toast.success("Task created successfully");

      // Invalidate the task list
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tasks.list],
      });

      // Invalidate task statistics
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tasks.statistics],
      });

      // Invalidate request tasks
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tasks.detail],
      });
    },
    onError: (error: AxiosError<any>) => {
      toast.error(error.response?.data?.detail || "Failed to create task");
      console.error("Error creating task:", error);
    },
  });
};
