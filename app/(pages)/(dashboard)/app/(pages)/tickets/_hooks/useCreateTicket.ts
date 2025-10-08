import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { getQueryClient } from "@services/get-query-client";
import { Response } from "@types";
import { CreateTicket, Ticket, TicketMessage } from "../_types";
import { toast } from "sonner";

export const createTicket = async (
  data: CreateTicket
): Promise<Response<{ ticket: Ticket; message: TicketMessage }>> => {
  const formData = new FormData();
  formData.append("subject", data.subject);
  formData.append("content", data.content);

  if (data.attachment) {
    formData.append("attachment", data.attachment);
  }

  const response = await axios.post<
    Response<{ ticket: Ticket; message: TicketMessage }>
  >(endpoints.tickets.create, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const useCreateTicket = () => {
  const queryClient = getQueryClient();

  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      toast.success("Ticket created successfully");
      queryClient.invalidateQueries({
        queryKey: [queryKeys.tickets.list],
      });
    },
    onError: (error) => {
      console.error("Error creating ticket:", error);
      toast.error("Failed to create ticket");
    },
  });
};
