import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { AssignedUserRole } from "../types";

export const getAssignedUserRole = async (uuid: string) => {
  const response = await axios.get<Response<AssignedUserRole>>(
    endpoints.projects.assign.assignedUserRole(uuid)
  );

  return response.data;
};

const useGetAssignedUserRole = (uuid: string) => {
  return useQuery({
    queryKey: [queryKeys.projects.assignedUserRole, uuid],
    queryFn: () => getAssignedUserRole(uuid),
    enabled: !!uuid,
  });
};

export default useGetAssignedUserRole;
