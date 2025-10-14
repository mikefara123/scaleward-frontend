/**
 * Hook to update custom documentation
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import { toast } from "sonner";
import type { CodebaseDocument, UseUpdateDocumentData } from "../_types";

export function useUpdateDocument(documentId: number, knowledgeBaseId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: UseUpdateDocumentData
    ): Promise<CodebaseDocument> => {
      const response = await axios.patch(
        endpoints.knowledgeBase.documents.update(documentId),
        data
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Document Updated", {
        description: `"${data.title}" has been updated`,
      });

      // Invalidate documents list and detail
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.documents.list(knowledgeBaseId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.documents.detail(documentId),
      });
    },
    onError: (error: Error) => {
      toast.error("Failed to Update Document", {
        description: error.message || "An error occurred",
      });
    },
  });
}

