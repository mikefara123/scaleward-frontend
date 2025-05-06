import endpoints from "@/app/_services/endpoints";
import queryKeys from "@/app/_services/query-keys";
import { useProjectStore } from "@/app/_store/useProjectStore";
import axios from "@services/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateProjectFormData } from "../_types/types";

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
