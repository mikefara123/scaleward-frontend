"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { GalleryVerticalEnd } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button, Input, Label } from "@/components/ui";
import { routes } from "@/constants/routes";
import { CookieStore } from "@/lib/cookie-store";
import { useRouter, useSearchParams } from "next/navigation";
import useVerifyOtp from "../hooks/useVerifyOtp";
import OtpTimer from "./otp-timer";

const schema = z.object({
  otp: z.string().min(1, { message: "OTP is required" }),
});

type VerifyOtpFormData = z.infer<typeof schema>;

export function VerifyOtpForm() {
  const { mutateAsync: verifyOtp, isPending } = useVerifyOtp();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const otp = searchParams.get("otp");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyOtpFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      otp: otp || "",
    },
  });

  // Handle form submission
  const onSubmit = async (data: VerifyOtpFormData) => {
    try {
      await verifyOtp({ ...data, email: email! });
    } catch (error) {
      // Error handling is already implemented in axios interceptors
      // Additional form-specific error handling can be added here
    }
  };

  const handleChangeEmail = () => {
    CookieStore.remove("isNewUser");
    CookieStore.remove("isProfileComplete");
    CookieStore.remove("otp_duration_as_seconds");
    router.push(`${routes.auth.login}`);
  };

  if (!email) {
    return (
      <div className="flex flex-col gap-6 items-center justify-center h-full">
        <p className="text-sm text-muted-foreground">
          No email found, please try again
        </p>
        <Button variant="secondary" onClick={handleChangeEmail}>
          Back to login
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-col items-center gap-2 font-medium">
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
              <span className="sr-only">EZPZ Inc.</span>
            </div>
            <h1 className="text-xl font-bold">Verify your OTP</h1>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 justify-between">
                <Label
                  htmlFor="email"
                  className={errors.otp ? "text-destructive" : ""}
                >
                  OTP
                </Label>
                <OtpTimer email={email!} />
              </div>
              <Input
                id="otp"
                type="text"
                placeholder="Enter OTP"
                className={errors.otp ? "border-destructive" : ""}
                disabled={isPending}
                {...register("otp")}
              />
              {errors.otp && (
                <p className="text-sm text-destructive">{errors.otp.message}</p>
              )}
            </div>
            <div className="flex gap-2 items-center">
              <Button
                variant="outline"
                className="flex-1"
                type="button"
                onClick={handleChangeEmail}
              >
                Change Email
              </Button>
              <Button type="submit" className="flex-1" disabled={isPending}>
                {isPending ? "Verifying..." : "Verify"}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
