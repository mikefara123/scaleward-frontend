import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation } from "@tanstack/react-query";

type PaymentMethodCallbackParams = {
  setup_intent_id: string;
};

const paymentMethodsCallback = async (params: PaymentMethodCallbackParams) => {
  const response = await axios.post(
    endpoints.onboarding.paymentMethods.callback,
    params
  );
  return response.data;
};

export const usePaymentMethodsCallback = () => {
  return useMutation({
    mutationFn: paymentMethodsCallback,
  });
};
