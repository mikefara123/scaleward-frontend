import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { getQueryClient } from "@services/get-query-client";
import { Response } from "@types";
import { Request, UpdateRequestInput } from "../_types";
import { AxiosError } from "axios";
import { toast } from "sonner";

export const updateRequest = async ({
  project__uuid,
  uuid,
  ...data
}: UpdateRequestInput) => {
  const response = await axios.patch<Response<Request>>(
    endpoints.requests.update(uuid),
    data,
    { params: { project__uuid } }
  );

  return response.data;
};

export const useUpdateRequest = () => {
  const queryClient = getQueryClient();

  return useMutation({
    mutationFn: updateRequest,
    onSuccess: (_, variables) => {
      toast.success("Request updated successfully");
      // Invalidate the request list
      queryClient.invalidateQueries({
        queryKey: [queryKeys.requests.list],
      });

      // Invalidate the specific request detail
      queryClient.invalidateQueries({
        queryKey: [queryKeys.requests.detail, variables.uuid],
      });

      // Invalidate the request statistics
      queryClient.invalidateQueries({
        queryKey: [queryKeys.requests.statistics],
      });
    },
    onError: (error: AxiosError<any>) => {
      toast.error(error.response?.data?.detail || "Failed to update request");
      console.error("Error updating request:", error);
    },
  });
};
