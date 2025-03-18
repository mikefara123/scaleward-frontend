import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Project } from "../types";

export const getProjects = async () => {
  const response = await axios.get<Response<Project[]>>(
    endpoints.projects.list
  );

  return response.data;
};

const useGetProjects = () => {
  return useQuery({
    queryKey: [queryKeys.projects.list],
    queryFn: getProjects,
  });
};

export default useGetProjects;
