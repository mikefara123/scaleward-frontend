import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Package } from "../types";

export const getPackages = async () => {
  const response = await axios.get<Response<Package[]>>(
    endpoints.packages.list
  );

  return response.data;
};

const useGetPackages = () => {
  return useQuery({
    queryKey: [queryKeys.packages],
    queryFn: getPackages,
  });
};

export default useGetPackages;
