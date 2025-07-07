import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { getQueryClient } from "@services/get-query-client";
import queryKeys from "@services/query-keys";
import { useProjectStore } from "@store/useProjectStore";
import { useMutation } from "@tanstack/react-query";
import { Task, UpdateTaskInput } from "@tasks/_types";
import { Response } from "@types";
import { AxiosError } from "axios";
import { toast } from "sonner";

const formatTaskData = (
  data: Omit<UpdateTaskInput, "uuid" | "project__uuid">
) => {
  return Object.entries(data).reduce((acc, [key, value]) => {
    // Skip undefined values
    if (value === undefined || value === null) return acc;

    // Include all other values
    return { ...acc, [key]: value };
  }, {});
};

export const updateTask = async ({
  uuid,
  project__uuid,
  ...data
}: UpdateTaskInput): Promise<Response<Task>> => {
  const response = await axios.patch<Response<Task>>(
    endpoints.tasks.update(uuid),
    formatTaskData(data),
    {
      params: {
        project__uuid: project__uuid,
      },
    }
  );

  return response.data;
};

export const useUpdateTask = () => {
  const queryClient = getQueryClient();
  const { activeProject } = useProjectStore();

  return useMutation({
    mutationFn: (data: UpdateTaskInput) =>
      updateTask({ ...data, project__uuid: activeProject?.uuid }),
    onSuccess: () => {
      toast.success("Task updated successfully");
      // Invalidate the task list
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tasks.list],
      });

      // Invalidate the specific task detail
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tasks.detail],
      });

      // Invalidate task statistics
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tasks.statistics],
      });
    },
    onError: (error: AxiosError<{ detail: string }>) => {
      toast.error(error.response?.data?.detail || "Failed to update task");
      console.error(error);
    },
  });
};
