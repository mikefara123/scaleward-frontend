import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useQuery } from "@tanstack/react-query";
import { PaymentInfo } from "../_types";
import queryKeys from "@services/query-keys";

export const getPaymentInfo = async () => {
  const response = await axios.get<PaymentInfo>(endpoints.billings.paymentInfo);
  return response.data;
};

export function useGetPaymentInfo() {
  return useQuery({
    queryKey: [queryKeys.billings.paymentInfo],
    queryFn: getPaymentInfo,
  });
}
