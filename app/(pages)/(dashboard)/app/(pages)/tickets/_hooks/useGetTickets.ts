import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { PaginatedResponse, Pagination, Response } from "@types";
import { useQuery } from "@tanstack/react-query";
import { Ticket } from "@tickets/_types";

export const getTickets = async (params: Pagination) => {
  const response = await axios.get<Response<PaginatedResponse<Ticket>>>(
    endpoints.tickets.list,
    {
      params,
    }
  );

  return response.data;
};

export const useGetTickets = (params: Pagination) => {
  return useQuery({
    queryKey: [queryKeys.tickets.list, params],
    queryFn: () => getTickets(params),
  });
};
