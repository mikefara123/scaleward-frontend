"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useGetCaptchaKey, useVerifyCaptchaKey } from "@components/captcha";
import Logo from "@components/layout/_components/logo";
import { Button, Input, Label } from "@components/ui";
import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { useSendOtp } from "../_hooks";

const sendOtpSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
});

type SendOtpFormData = z.infer<typeof sendOtpSchema>;

export function SendOtpForm() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const { mutateAsync: verifyCaptchaKey } = useVerifyCaptchaKey();
  const { data: captchaKeyData } = useGetCaptchaKey();

  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const errorMessage = searchParams.get("errorMessage");
  const { mutateAsync: sendOtp, isPending } = useSendOtp();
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

  // Initialize react-hook-form with zod validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SendOtpFormData>({
    resolver: zodResolver(sendOtpSchema),
    defaultValues: {
      email: "",
    },
  });

  // Handle form submission
  const onSubmit = async (data: SendOtpFormData) => {
    try {
      // Check if reCAPTCHA is configured
      const isCaptchaConfigured =
        captchaKeyData?.configured && captchaKeyData?.site_key;

      if (isCaptchaConfigured) {
        // Execute reCAPTCHA only if it's configured
        if (!executeRecaptcha) {
          toast.error("reCAPTCHA not ready. Please try again.");
          return;
        }

        const captchaToken = await executeRecaptcha("send_otp");

        if (!captchaToken) {
          toast.error("Failed to verify reCAPTCHA. Please try again.");
          return;
        }

        // Verify captcha token
        await verifyCaptchaKey({
          token: captchaToken,
          action: "send_otp",
        });

        // If captcha verification succeeds (no error thrown), proceed
        // The API call itself validates the captcha
      }

      // Proceed with OTP sending (with or without captcha based on configuration)
      const response = await sendOtp(data);
      if (response?.status === 200) {
        // add otp to url if it exists
        if (response.otp) {
          router.push(
            `${routes.auth.verifyOtp}?email=${data.email}&otp=${response.otp}`
          );
        } else {
          router.push(`${routes.auth.verifyOtp}?email=${data.email}`);
        }

        CookieStore.set(
          "otp_duration_as_seconds",
          response.otp_duration_as_seconds.toString()
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  const handleGoogleLogin = () => {
    router.push("/api/auth/google");
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-2 font-medium">
              <div className="flex items-center justify-center">
                <Logo />
              </div>
              <span className="sr-only">Scaleward Inc.</span>
            </div>
            <h1 className="text-xl font-bold">Welcome to Scaleward</h1>
          </div>
          <div className="flex flex-col gap-6">
            <div className="grid gap-3">
              <Label
                htmlFor="email"
                className={errors.email ? "text-destructive" : ""}
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className={errors.email ? "border-destructive" : ""}
                disabled={isPending}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Sending OTP..." : "Send OTP"}
            </Button>
          </div>
          <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
            <span className="relative z-10 bg-background px-2 text-muted-foreground">
              Or
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-1">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleGoogleLogin}
              type="button"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Continue with Google
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
