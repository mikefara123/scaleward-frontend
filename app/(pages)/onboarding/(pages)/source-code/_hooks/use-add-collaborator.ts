import queryKeys from "@/app/_services/query-keys";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Response } from "@types";
import { toast } from "sonner";
import { AddCollaboratorResponse } from "../types";

type Props = {
  project_id: number;
  repository_urls: string[];
};
const addCollaborator = async ({ project_id, repository_urls }: Props) => {
  const response = await axios.post<Response<AddCollaboratorResponse>>(
    endpoints.onboarding.sourceCode.githubManual,
    {
      project_id,
      repository_urls,
    }
  );
  return response.data;
};
export function useAddCollaborator() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addCollaborator,
    onSuccess: (data) => {
      toast.success(data.result.message);
      queryClient.refetchQueries({
        queryKey: [queryKeys.onboarding.status],
      });
    },
    onError: (error) => {
      toast.error(
        `Error adding collaborator: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    },
  });
}
