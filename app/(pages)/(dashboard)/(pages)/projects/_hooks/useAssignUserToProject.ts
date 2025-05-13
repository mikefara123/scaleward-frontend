import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
type Data = {
  user: number;
  user_role: number;
  project: number;
  project__uuid: string;
};

const assignUserToProject = async (data: Data) => {
  const { project__uuid, ...rest } = data;
  // send rest as data in an
  const response = await axios.post(
    endpoints.projects.assign.assignUser,
    [rest],
    {
      params: {
        project__uuid,
      },
    }
  );
  return response.data;
};

export const useAssignUserToProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: assignUserToProject,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.projects.assignedUsers],
      });
    },
  });
};
