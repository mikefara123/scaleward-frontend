/**
 * Hook to trigger comprehensive audit
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import { toast } from "sonner";

type ComprehensiveAuditResponse = {
  message: string;
  task_id: string;
};

export function useTriggerComprehensiveAudit(knowledgeBaseId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<ComprehensiveAuditResponse> => {
      const response = await axios.post(
        endpoints.knowledgeBase.comprehensiveAudit(knowledgeBaseId)
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Comprehensive Audit Started", {
        description: "This may take several minutes to complete",
      });

      // Invalidate status to show new audit
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.status(knowledgeBaseId),
      });
    },
    onError: (error: Error) => {
      toast.error("Audit Failed", {
        description: error.message || "Failed to start comprehensive audit",
      });
    },
  });
}

