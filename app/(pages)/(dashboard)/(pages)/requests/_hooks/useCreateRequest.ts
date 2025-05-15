import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { getQueryClient } from "@services/get-query-client";
import { Response } from "@types";
import { CreateRequestInput, Request } from "../_types";
import { toast } from "sonner";
import { AxiosError } from "axios";

export const createRequest = async (
  data: CreateRequestInput
): Promise<Response<Request>> => {
  const formData = new FormData();
  formData.append("project__uuid", data.project__uuid);
  formData.append("project", data.project.toString());
  formData.append("title", data.title);
  if (data.description) {
    formData.append("description", data.description);
  }
  if (data.priority) {
    formData.append("priority", data.priority);
  }
  if (data.attachments) {
    if (data.attachments.length > 1) {
      data.attachments.forEach((file) => {
        formData.append("attachments", file);
      });
    } else {
      formData.append("attachments", data.attachments[0]);
    }
  }

  const response = await axios.post<Response<Request>>(
    endpoints.requests.create,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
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
    onError: (error: AxiosError<any>) => {
      toast.error(error.response?.data?.detail || "Failed to create request");
      console.error("Error creating request:", error);
    },
  });
};
