import { routes } from "@/constants/routes";
import { CookieStore } from "@/lib/cookie-store";
import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { UpdateInformationFormData } from "../types";

const updateInformation = async (data: UpdateInformationFormData) => {
  const response = await axios.patch(endpoints.accounts.profile.profile, data);
  return response.data;
};

const useUpdateInformation = () => {
  const router = useRouter();
  return useMutation({
    mutationFn: updateInformation,
    onSuccess: () => {
      CookieStore.remove("isProfileComplete");
      router.push(routes.dashboard);
    },
  });
};

export default useUpdateInformation;
