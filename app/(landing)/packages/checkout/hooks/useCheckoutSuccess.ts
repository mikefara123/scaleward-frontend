import { COOKIE_TOKEN_NAME } from "@/app/auth";
import { routes } from "@/constants/routes";
import { CookieStore } from "@/lib/cookie-store";
import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { CheckoutSuccessResponse } from "../types";

const checkoutSuccess = async (session_id: string) => {
  const response = await axios.get<Response<CheckoutSuccessResponse>>(
    endpoints.stripe.success,
    {
      params: {
        session_id,
      },
    }
  );
  if (response.data.result.token) {
    CookieStore.set(COOKIE_TOKEN_NAME, response.data.result.token);
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete("session_id");
    window.location.href = `${routes.dashboard}?${searchParams.toString()}`;
  }
  return response.data;
};

const useCheckoutSuccess = (session_id: string) => {
  return useQuery({
    queryKey: [queryKeys.checkoutSuccess, session_id],
    queryFn: () => checkoutSuccess(session_id),
    enabled: !!session_id,
  });
};

export default useCheckoutSuccess;
