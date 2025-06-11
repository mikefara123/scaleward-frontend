"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { toast } from "sonner";

import { useGetCaptchaKey, useVerifyCaptchaKey } from "@components/captcha";
import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import { useSendOtp, useVerifyOtp } from "../_hooks";
import { LoginStep, SendOtpFormData, VerifyOtpFormData } from "../_types";
import { EmailForm } from "./email-form";
import { LoginHeader } from "./login-header";
import { OtpForm } from "./otp-form";

export function UnifiedLoginForm() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const { mutateAsync: verifyCaptchaKey } = useVerifyCaptchaKey();
  const { data: captchaKeyData } = useGetCaptchaKey();

  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const errorMessage = searchParams.get("errorMessage");
  const urlEmail = searchParams.get("email");
  const urlOtp = searchParams.get("otp");

  // Initialize state based on URL parameters
  const [currentStep, setCurrentStep] = useState<LoginStep>("email");
  const [userEmail, setUserEmail] = useState(urlEmail || "");
  const [otp, setOtp] = useState(urlOtp || "");
  const [shouldAnimate, setShouldAnimate] = useState(false);

  const { mutateAsync: sendOtp, isPending: isSendingOtp } = useSendOtp();
  const { mutateAsync: verifyOtp, isPending: isVerifyingOtp } = useVerifyOtp();
  const router = useRouter();

  // Display error messages from OAuth flow
  useEffect(() => {
    if (error) {
      switch (error) {
        case "AuthenticationFailed":
          toast.error("Authentication failed. Please try again.");
          break;
        case "AuthenticationError":
          toast.error("Authentication error. Please try again later.");
          console.error("Authentication error:", errorMessage);
          break;
        case "NoCodeProvided":
          toast.error("No authentication code provided.");
          break;
        default:
          toast.error("An error occurred during authentication.");
          break;
      }

      // Clean URL parameters after showing the error
      router.replace(routes.auth.login);
    }
  }, [error, errorMessage, router]);

  // Handle email submission
  const handleEmailSubmit = async (data: SendOtpFormData) => {
    try {
      const isCaptchaConfigured =
        captchaKeyData?.configured && captchaKeyData?.site_key;

      if (isCaptchaConfigured) {
        if (!executeRecaptcha) {
          toast.error("reCAPTCHA not ready. Please try again.");
          return;
        }

        const captchaToken = await executeRecaptcha("send_otp");
        if (!captchaToken) {
          toast.error("Failed to verify reCAPTCHA. Please try again.");
          return;
        }

        await verifyCaptchaKey({
          token: captchaToken,
          action: "send_otp",
        });
      }

      const response = await sendOtp(data);
      if (response?.status === 200) {
        setUserEmail(data.email);
        setOtp(response.otp);
        setCurrentStep("otp");
        setShouldAnimate(true);

        if (response.otp_duration_as_seconds) {
          CookieStore.set(
            "otp_duration_as_seconds",
            response.otp_duration_as_seconds.toString()
          );
        }

        // Clean URL after successful send
        router.replace(routes.auth.login, { scroll: false });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  // Handle OTP submission
  const handleOtpSubmit = async (data: VerifyOtpFormData) => {
    try {
      await verifyOtp({ ...data, email: userEmail });
    } catch (error) {
      console.error("OTP verification error:", error);
    }
  };

  // Handle resend OTP
  const handleResendOtp = async () => {
    if (!userEmail) return;

    try {
      const response = await sendOtp({ email: userEmail });
      if (response?.otp_duration_as_seconds) {
        CookieStore.set(
          "otp_duration_as_seconds",
          response.otp_duration_as_seconds.toString()
        );
      }
      toast.success("OTP sent successfully!");
    } catch (error) {
      console.error("Resend OTP error:", error);
      toast.error("Failed to resend OTP. Please try again.");
    }
  };

  // Handle changing email (go back to email step)
  const handleChangeEmail = () => {
    CookieStore.remove("otp_duration_as_seconds");
    setShouldAnimate(false);
    setCurrentStep("email");
    setUserEmail("");
    router.replace(routes.auth.login, { scroll: false });
  };

  const handleGoogleLogin = () => {
    router.push("/api/auth/google");
  };

  return (
    <div className="flex flex-col gap-6">
      <LoginHeader currentStep={currentStep} />

      <div className="relative h-auto">
        {currentStep === "email" ? (
          <EmailForm
            onSubmit={handleEmailSubmit}
            isLoading={isSendingOtp}
            defaultEmail={urlEmail || ""}
            onGoogleLogin={handleGoogleLogin}
          />
        ) : (
          <OtpForm
            onSubmit={handleOtpSubmit}
            isLoading={isVerifyingOtp}
            defaultOtp={otp}
            userEmail={userEmail}
            onResendOtp={handleResendOtp}
            onChangeEmail={handleChangeEmail}
            shouldAnimate={shouldAnimate}
          />
        )}
      </div>
    </div>
  );
}
