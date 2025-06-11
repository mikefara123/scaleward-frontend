export type LoginStep = "email" | "otp";

export type SendOtpFormData = {
  email: string;
};

export type VerifyOtpFormData = {
  otp: string;
};
