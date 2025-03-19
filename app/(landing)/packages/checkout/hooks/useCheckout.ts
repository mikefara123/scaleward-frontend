import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import { Response } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { CheckoutParams } from "../../types";

type CheckoutResponse = {
  checkout_url: string;
  session_id: string;
};
const checkout = async (data: CheckoutParams) => {
  const response = await axios.post<Response<CheckoutResponse>>(
    endpoints.stripe.checkout,
    data
  );
  return response.data;
};

const useCheckout = () => {
  return useMutation({
    mutationFn: checkout,
    onSuccess: (data) => {
      window.location.href = data.result.checkout_url;
    },
  });
};

export default useCheckout;
