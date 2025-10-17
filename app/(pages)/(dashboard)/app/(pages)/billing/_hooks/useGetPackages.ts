import endpoints from "@/app/_services/endpoints";
import queryKeys from "@/app/_services/query-keys";
import axios from "@services/axios";
import { useQuery } from "@tanstack/react-query";
import { Response } from "@types";
import type { Package } from "../_types";
type UseGetPackagesOptions = {
  enabled?: boolean;
};

const getPackages = async () => {
  const response = await axios.get<Response<Package[]>>(
    endpoints.packages.list
  );
  return response.data.result;
};
export function useGetPackages(options: UseGetPackagesOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: [queryKeys.packages],
    queryFn: getPackages,
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}
