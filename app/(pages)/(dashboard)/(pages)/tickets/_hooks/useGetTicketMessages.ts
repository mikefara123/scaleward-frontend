import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response } from "@types";
import { useQuery } from "@tanstack/react-query";
import { TicketMessage } from "@tickets/_types";

export const getTicketMessages = async (ticket_uuid: string) => {
  if (!ticket_uuid) return null;

  const response = await axios.get<Response<TicketMessage[]>>(
    endpoints.tickets.getMessages(ticket_uuid)
  );

  return response.data;
};

export const useGetTicketMessages = (ticket_uuid: string) => {
  return useQuery({
    queryKey: [queryKeys.tickets.detail, ticket_uuid, "messages"],
    queryFn: () => getTicketMessages(ticket_uuid),
    enabled: !!ticket_uuid,
  });
};
