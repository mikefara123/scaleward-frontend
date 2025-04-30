import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { getQueryClient } from "@services/get-query-client";
import { Response } from "@types";
import { Task } from "@tasks/_types";
import { useProjectStore } from "@store/useProjectStore";
import { toast } from "sonner";
import { UpdateTaskInput } from "../_types";
import { format } from "date-fns";

const formatTaskData = (
  data: Omit<UpdateTaskInput, "uuid" | "project__uuid">
) => {
  return Object.entries(data).reduce((acc, [key, value]) => {
    // Skip undefined values
    if (value === undefined || value === null) return acc;

    // Format dates to YYYY-MM-DD
    if (
      (key === "start_date" || key === "end_date") &&
      (typeof value === "string" || typeof value === "number")
    ) {
      if (value)
        return { ...acc, [key]: format(new Date(value), "yyyy-MM-dd") };
      else return acc;
    }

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
    onSuccess: (_, variables) => {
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
  });
};
