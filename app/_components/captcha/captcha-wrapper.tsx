"use client";

import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { useGetCaptchaKey } from "./use-get-captcha-key";

type CaptchaWrapperProps = {
  children: React.ReactNode;
};

export function CaptchaWrapper({ children }: CaptchaWrapperProps) {
  const { data: captchaKeyData, isLoading } = useGetCaptchaKey();
  const captchaKey = captchaKeyData?.site_key;

  // Don't render GoogleReCaptchaProvider if we don't have a valid site key
  if (isLoading || !captchaKey || captchaKey.trim() === "") {
    return <>{children}</>;
  }

  return (
    <GoogleReCaptchaProvider reCaptchaKey={captchaKey}>
      {children}
    </GoogleReCaptchaProvider>
  );
}
