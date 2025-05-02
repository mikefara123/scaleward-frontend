import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { getQueryClient } from "@services/get-query-client";
import { Response } from "@types";
import { CreateRequestInput, Request } from "../_types";
import { toast } from "sonner";

export const createRequest = async (
  data: CreateRequestInput
): Promise<Response<Request>> => {
  const response = await axios.post<Response<Request>>(
    endpoints.requests.create,
    data,
    {
      params: {
        project__uuid: data.project__uuid,
      },
    }
  );

  return response.data;
};

export const useCreateRequest = () => {
  const queryClient = getQueryClient();

  return useMutation({
    mutationFn: createRequest,
    onSuccess: () => {
      toast.success("Request created successfully");
      queryClient.invalidateQueries({
        queryKey: [queryKeys.requests.list],
      });
    },
    onError: (error) => {
      console.error("Error creating request:", error);
      toast.error("Failed to create request");
    },
  });
};
