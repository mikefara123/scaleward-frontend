"use client";

import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useMutation } from "@tanstack/react-query";
import { getQueryClient } from "@services/get-query-client";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { Response } from "@types";

type CancelSubscriptionParams = {
  subscription_id: string;
};

export const cancelSubscription = async ({
  subscription_id,
}: CancelSubscriptionParams) => {
  const response = await axios.post<Response<{ success: boolean }>>(
    endpoints.packages.cancel,
    { subscription_id }
  );
  return response.data;
};

export function useCancelSubscription() {
  const queryClient = getQueryClient();

  return useMutation({
    mutationFn: cancelSubscription,
    onSuccess: () => {
      toast.success("Subscription successfully scheduled for cancellation");
      queryClient.invalidateQueries({
        queryKey: [queryKeys.billings.paymentInfo],
      });
    },
    onError: (error: AxiosError<any>) => {
      console.error("Failed to cancel subscription:", error);
      toast.error(
        error.response?.data?.detail ||
          "Failed to cancel subscription. Please try again later."
      );
    },
  });
}
