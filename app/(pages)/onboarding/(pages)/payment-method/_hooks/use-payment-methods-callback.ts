import queryKeys from "@/app/_services/query-keys";
import { useClearOnboardingMetaData } from "@/app/_store/useOnboardingStore";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation, useQueryClient } from "@tanstack/react-query";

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
  const queryClient = useQueryClient();
  const clearOnboardingMetaData = useClearOnboardingMetaData();
  return useMutation({
    mutationFn: paymentMethodsCallback,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.onboarding.status],
      });
      clearOnboardingMetaData();
    },
  });
};
