import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { useQuery } from "@tanstack/react-query";

type Response = {
  site_key: string;
  configured: boolean;
};

export const getCaptchaKey = async () => {
  const response = await axios.get<Response>(
    endpoints.core.captcha.recaptchaKey
  );

  return response.data;
};

export const useGetCaptchaKey = () => {
  return useQuery({
    queryKey: [queryKeys.core.recaptchaKey],
    queryFn: () => getCaptchaKey(),
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });
};
