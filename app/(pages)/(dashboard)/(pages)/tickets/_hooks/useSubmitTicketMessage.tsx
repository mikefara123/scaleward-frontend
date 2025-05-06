import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { getQueryClient } from "@services/get-query-client";
import { Response } from "@types";
import { TicketMessage } from "../_types";
import { toast } from "sonner";

type SubmitTicketMessageInput = {
  ticket_uuid: string;
  content: string;
  attachment?: File | null;
};

export const submitTicketMessage = async (
  data: SubmitTicketMessageInput
): Promise<Response<TicketMessage>> => {
  const formData = new FormData();
  formData.append("ticket_uuid", data.ticket_uuid);
  formData.append("content", data.content);

  if (data.attachment) {
    formData.append("attachment", data.attachment);
  }

  const response = await axios.post<Response<TicketMessage>>(
    endpoints.tickets.createMessage,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const useSubmitTicketMessage = () => {
  const queryClient = getQueryClient();

  return useMutation({
    mutationFn: submitTicketMessage,
    onSuccess: (_, variables) => {
      toast.success("Message sent successfully");
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tickets.detail, variables.ticket_uuid, "messages"],
      });
    },
    onError: (error) => {
      console.error("Error sending message:", error);
      toast.error("Failed to send message");
    },
  });
};
