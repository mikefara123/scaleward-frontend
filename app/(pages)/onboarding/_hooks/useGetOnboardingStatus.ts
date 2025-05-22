import queryKeys from "@/app/_services/query-keys";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useQuery } from "@tanstack/react-query";
import { Response } from "@types";
import { OnboardingStatus } from "../types";
const getOnboardingStatus = async () => {
  const response = await axios.get<Response<OnboardingStatus>>(
    endpoints.onboarding.status
  );
  return response.data;
};

export const useGetOnboardingStatus = () => {
  return useQuery({
    queryKey: [queryKeys.onboarding.status],
    queryFn: getOnboardingStatus,
  });
};
