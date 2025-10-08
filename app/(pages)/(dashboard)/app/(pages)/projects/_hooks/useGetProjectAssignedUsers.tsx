import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useProjectStore } from "@store/useProjectStore";
import { useQuery } from "@tanstack/react-query";
import { Response } from "@types";
import { AssignedUserRole } from "../_types";
type Params = {
  search?: string;
  project__uuid?: string;
  project_id?: string | number;
};

export const getProjectAssignedUsers = async (params: Params) => {
  const response = await axios.get<Response<AssignedUserRole[]>>(
    endpoints.projects.assign.list,
    {
      params,
    }
  );

  return response.data;
};

export const useGetProjectAssignedUsers = (params?: Params) => {
  const { activeProject } = useProjectStore();

  return useQuery({
    queryKey: [queryKeys.projects.assignedUsers, params],
    queryFn: () =>
      getProjectAssignedUsers({
        ...params,
        project__uuid: activeProject?.uuid ?? "",
        project_id: activeProject?.id ?? "",
      }),
    enabled: !!activeProject?.uuid || !!activeProject?.id,
  });
};
