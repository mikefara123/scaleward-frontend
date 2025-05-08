import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useProjectStore } from "@store/useProjectStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateProjectFormData } from "../_types";

const createProject = async (data: CreateProjectFormData) => {
  const response = await axios.post(endpoints.projects.create, data);

  return response.data;
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();
  const { setActiveProject } = useProjectStore();

  return useMutation({
    mutationFn: createProject,
    onSuccess: (data) => {
      setActiveProject(data.result);
      queryClient.invalidateQueries({ queryKey: [queryKeys.projects.list] });
    },
  });
};
