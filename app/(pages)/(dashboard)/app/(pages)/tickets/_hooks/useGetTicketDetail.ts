import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response } from "@types";
import { useQuery } from "@tanstack/react-query";
import { Ticket } from "@tickets/_types";

export const getTicketDetail = async (uuid: string) => {
  const response = await axios.get<Response<Ticket>>(
    endpoints.tickets.get(uuid)
  );

  return response.data;
};

export const useGetTicketDetail = (uuid: string) => {
  return useQuery({
    queryKey: [queryKeys.tickets.detail, uuid],
    queryFn: () => getTicketDetail(uuid),
    enabled: !!uuid,
  });
};
