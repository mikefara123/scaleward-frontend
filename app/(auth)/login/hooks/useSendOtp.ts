import { SendOtpResponse } from "@/app/api/auth/send-otp/route";
import axios from "@/services/axios";
import { useMutation } from "@tanstack/react-query";
type Props = {
  email: string;
};
export const sendOtp = async (data: Props) => {
  const response = await axios.post("/api/auth/send-otp", data, {
    baseURL: "",
  });

  return response.data;
};

const useSendOtp = () => {
  return useMutation<SendOtpResponse, Error, Props>({
    mutationFn: sendOtp,
  });
};

export default useSendOtp;
