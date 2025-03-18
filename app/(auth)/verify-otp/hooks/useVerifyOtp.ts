"use client";

import axios from "@/services/axios";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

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
  return useMutation({
    mutationFn: verifyOtp,
    onSuccess: () => {
      const searchParams = new URLSearchParams(window.location.search);
      const redirect = searchParams.get("redirect") || "/";
      router.replace(redirect);
    },
  });
};

export default useVerifyOtp;
