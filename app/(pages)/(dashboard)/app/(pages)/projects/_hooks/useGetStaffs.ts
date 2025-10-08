import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useProjectStore } from "@store/useProjectStore";
import { useQuery } from "@tanstack/react-query";
import { PaginatedResponse, Response, User, UserType } from "@types";

export type StaffParams = {
  exclude_user_type?: UserType;
  is_superuser?: boolean;
  limit?: number;
  offset?: number;
  search?: string;
  project__uuid?: string;
  user_type?: UserType[];
};
const getStaffs = async (params: StaffParams) => {
  const response = await axios.get<Response<PaginatedResponse<User>>>(
    endpoints.accounts.users.staff,
    {
      params: {
        exclude_user_type: ["client"],
        is_superuser: false,
        limit: 10,
        ...params,
      },
    }
  );
  return response.data;
};

export const useGetStaffs = (params: StaffParams) => {
  const { activeProject } = useProjectStore();
  const queryParams = {
    ...params,
    project__uuid: activeProject?.uuid,
  };
  return useQuery({
    queryKey: [queryKeys.accounts.users.staff, queryParams],
    queryFn: () => getStaffs(queryParams),
    enabled: !!activeProject?.id && !!params.user_type,
  });
};
