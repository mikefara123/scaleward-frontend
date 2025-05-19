import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useQuery } from "@tanstack/react-query";
import { PaymentMethodSetupResponse } from "../types";

const setupPaymentMethods = async () => {
  const response = await axios.post<PaymentMethodSetupResponse>(
    endpoints.onboarding.paymentMethods.setup
  );
  return response.data;
};

export const useSetupPaymentMethods = () => {
  return useQuery({
    queryKey: [queryKeys.onboarding.paymentMethodsSetup],
    queryFn: setupPaymentMethods,
  });
};
