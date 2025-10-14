/**
 * Hook to create custom documentation
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import { toast } from "sonner";
import type { CodebaseDocument, UseCreateDocumentData } from "../_types";

export function useCreateDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: UseCreateDocumentData
    ): Promise<CodebaseDocument> => {
      const response = await axios.post(
        endpoints.knowledgeBase.documents.create,
        data
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Document Created", {
        description: `"${data.title}" has been added to the knowledge base`,
      });

      // Invalidate documents list
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.documents.list(data.knowledge_base),
      });
    },
    onError: (error: Error) => {
      toast.error("Failed to Create Document", {
        description: error.message || "An error occurred",
      });
    },
  });
}

