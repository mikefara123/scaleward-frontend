import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateRequestInput, Request } from "../types";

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

const useCreateRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.requests.list],
      });
    },
  });
};

export default useCreateRequest;
