/**
 * Hook for fetching environment variables
 * Currently using mock data - ready for API integration
 */

import queryKeys from "@services/query-keys";
import { useQuery } from "@tanstack/react-query";
import type { EnvironmentVariable } from "../_types";

// Mock data for development
const MOCK_ENV_VARS: EnvironmentVariable[] = [
  {
    id: 1,
    key: "DATABASE_URL",
    value: "postgresql://user:password@localhost:5432/mydb",
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    key: "API_KEY",
    value: "sk_test_1234567890abcdef",
    created_at: "2024-01-16T11:30:00Z",
    updated_at: "2024-01-16T11:30:00Z",
  },
  {
    id: 3,
    key: "JWT_SECRET",
    value: "super-secret-jwt-key-12345",
    created_at: "2024-01-17T09:15:00Z",
    updated_at: "2024-01-17T09:15:00Z",
  },
];

type UseGetEnvVarsProps = {
  projectId: number;
  enabled?: boolean;
};

export function useGetEnvVars({ projectId, enabled = true }: UseGetEnvVarsProps) {
  return useQuery({
    queryKey: queryKeys.environmentVariables.list(projectId),
    queryFn: async (): Promise<EnvironmentVariable[]> => {
      // TODO: Replace with actual API call
      // const { data } = await axios.get(endpoints.environmentVariables.list(projectId));
      // return data.result;
      
      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      return MOCK_ENV_VARS;
    },
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

