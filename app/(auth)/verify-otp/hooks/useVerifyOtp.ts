"use client";

import { routes } from "@/constants/routes";
import { CookieStore } from "@/lib/cookie-store";
import axios from "@/services/axios";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  email: string;
  otp: string;
};
export const verifyOtp = async (data: Props) => {
  const response = await axios.post("/api/auth/verify-otp", data, {
    baseURL: "",
  });

  return response.data;
};

const useVerifyOtp = () => {
  const router = useRouter();
  const isNewUser = CookieStore.get("isNewUser");
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  return useMutation({
    mutationFn: verifyOtp,
    onSuccess: () => {
      if (isNewUser) {
        router.replace(`${routes.landing.packages}?email=${email}`);
      } else {
        const searchParams = new URLSearchParams(window.location.search);
        const redirect = searchParams.get("redirect") || routes.dashboard;
        searchParams.delete("email");
        router.replace(`${redirect}?${searchParams.toString()}`);
      }
    },
  });
};

export default useVerifyOtp;
