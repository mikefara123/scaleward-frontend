import queryKeys from "@/app/_services/query-keys";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useQuery } from "@tanstack/react-query";

type TermsAndPrivacyData = {
  content: string;
  last_updated: string;
};

const getTermsData = async () => {
  const response = await axios.get<TermsAndPrivacyData>(endpoints.core.terms);
  return response.data;
};

export const useGetTermsData = () => {
  return useQuery({
    queryKey: [queryKeys.legal.terms],
    queryFn: getTermsData,
  });
};

const getPrivacyData = async () => {
  const response = await axios.get<TermsAndPrivacyData>(endpoints.core.privacy);
  return response.data;
};

export const useGetPrivacyData = () => {
  return useQuery({
    queryKey: [queryKeys.legal.privacy],
    queryFn: getPrivacyData,
  });
};
