import { COOKIE_TOKEN_NAME } from "@/app/auth";
import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useClearOnboardingMetaData } from "@store/useOnboardingStore";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

const googleCallback = async (code: string) => {
  const response = await axios.post(endpoints.accounts.auth.google, {
    code,
  });

  return response.data;
};

const useGoogleCallback = () => {
  const router = useRouter();
  const clearOnboardingMetaData = useClearOnboardingMetaData();

  return useMutation({
    mutationFn: googleCallback,
    onSuccess: (response) => {
      CookieStore.set(COOKIE_TOKEN_NAME, response.result.token.access);
      clearOnboardingMetaData();
      if (!response.result?.is_verified) {
        CookieStore.set("isProfileComplete", "false");
        router.push(routes.updateInformation);
      } else {
        router.push(routes.dashboard);
      }
    },
    onError: (error: any) => {
      return {
        error: error.response.data.result.error,
      };
    },
  });
};
export default useGoogleCallback;
