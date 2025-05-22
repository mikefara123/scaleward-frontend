import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useQuery } from "@tanstack/react-query";
import { Response } from "@types";
import { Project } from "../_types";

export const getProjects = async () => {
  const response = await axios.get<Response<Project[]>>(
    endpoints.projects.list
  );

  return response.data;
};

export const useGetProjects = (enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKeys.projects.list],
    queryFn: getProjects,
    retry: false,
    enabled,
  });
};
