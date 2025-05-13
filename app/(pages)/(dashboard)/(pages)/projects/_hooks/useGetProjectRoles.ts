import { PermissionKeys } from "@lib/permissions";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useProjectStore } from "@store/useProjectStore";
import { useQuery } from "@tanstack/react-query";
import { Response, UserType } from "@types";

type RoleGroupResponse = {
  id: number;
  name: UserType;
  permissions: PermissionKeys[];
};

const getProjectRoles = async (uuid: string) => {
  const response = await axios.get<Response<RoleGroupResponse[]>>(
    endpoints.projects.roleGroup,
    {
      params: {
        project__uuid: uuid,
      },
    }
  );
  return response.data;
};

export const useGetProjectRoles = () => {
  const { activeProject } = useProjectStore();
  return useQuery({
    queryKey: [queryKeys.projects.roles, activeProject?.id],
    queryFn: () => getProjectRoles(activeProject?.uuid ?? ""),
    enabled: !!activeProject?.id,
  });
};
