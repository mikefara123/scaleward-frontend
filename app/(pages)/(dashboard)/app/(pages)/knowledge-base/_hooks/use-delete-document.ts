/**
 * Hook to delete custom documentation
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import { toast } from "sonner";

export function useDeleteDocument(documentId: number, knowledgeBaseId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<void> => {
      await axios.delete(
        endpoints.knowledgeBase.documents.delete(documentId)
      );
    },
    onSuccess: () => {
      toast.success("Document Deleted", {
        description: "The document has been removed from the knowledge base",
      });

      // Invalidate documents list
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.documents.list(knowledgeBaseId),
      });
    },
    onError: (error: Error) => {
      toast.error("Failed to Delete Document", {
        description: error.message || "An error occurred",
      });
    },
  });
}

