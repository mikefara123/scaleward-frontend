import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Profile } from "../_types/types";

export const getProfile = async () => {
  const response = await axios.get<Response<Profile>>(
    endpoints.accounts.profile.profile
  );

  return response.data;
};

export const useGetProfile = () => {
  return useQuery({
    queryKey: [queryKeys.profile],
    queryFn: getProfile,
  });
};
