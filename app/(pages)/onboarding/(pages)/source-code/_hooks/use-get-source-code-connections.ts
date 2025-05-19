import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useQuery } from "@tanstack/react-query";
import { SourceCodeConnectionsResponse } from "../types";

const getSourceCodeConnections = async () => {
  const response = await axios.get<SourceCodeConnectionsResponse[]>(
    endpoints.onboarding.sourceCode.sourceCodeConnections
  );
  return response.data;
};

export const useGetSourceCodeConnections = () => {
  return useQuery({
    queryKey: [queryKeys.onboarding.sourceCodeConnections],
    queryFn: getSourceCodeConnections,
  });
};
