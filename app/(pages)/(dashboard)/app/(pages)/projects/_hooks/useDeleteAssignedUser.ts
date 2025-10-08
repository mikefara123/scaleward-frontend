import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useProjectStore } from "@store/useProjectStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
const deleteAssignedUser = async (id: number, uuid: string) => {
  const response = await axios.delete(endpoints.projects.assign.delete(id), {
    params: {
      project__uuid: uuid,
    },
  });
  return response.data;
};

export const useDeleteAssignedUser = () => {
  const queryClient = useQueryClient();
  const { activeProject } = useProjectStore();
  return useMutation({
    mutationFn: ({ id }: { id: number }) =>
      deleteAssignedUser(id, activeProject?.uuid || ""),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.projects.assignedUsers],
      });
    },
    onError: (error) => {
      console.error(error);
    },
  });
};
