/**
 * Hook for disconnecting GitHub account
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";

export function useDisconnectGitHub() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<void> => {
      await axios.delete(endpoints.github.disconnect);
    },
    onSuccess: () => {
      // Invalidate connection status to refetch
      queryClient.invalidateQueries({
        queryKey: queryKeys.github.connection(),
      });
    },
  });
}

