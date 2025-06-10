import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation } from "@tanstack/react-query";

type Response = {
  token: string;
  action: string;
};

export const verifyCaptchaKey = async (token: string, action: string) => {
  const response = await axios.post<Response>(endpoints.core.captcha.verify, {
    token,
    action,
  });

  return response.data;
};

export const useVerifyCaptchaKey = () => {
  return useMutation({
    mutationFn: (data: { token: string; action: string }) =>
      verifyCaptchaKey(data.token, data.action),
  });
};
