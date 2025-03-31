"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { GalleryVerticalEnd } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { routes } from "@/constants/routes";
import useClipboard from "@/hooks/use-clipboard";
import { CookieStore } from "@/lib/cookie-store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import useSendOtp from "../hooks/useSendOtp";

const sendOtpSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
});

type SendOtpFormData = z.infer<typeof sendOtpSchema>;

export function SendOtpForm() {
  const { mutateAsync: sendOtp, isPending } = useSendOtp();
  const router = useRouter();
  const [copiedText, copy] = useClipboard();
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
    const response = await sendOtp(data);
    if (response?.status === 200) {
      router.push(`${routes.auth.verifyOtp}?email=${data.email}`);
      if (response.otp) {
        await copy(response.otp);
        toast.success("OTP copied to clipboard");
      }
      CookieStore.set(
        "otp_duration_as_seconds",
        response.otp_duration_as_seconds.toString()
      );
    }
  };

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
            <h1 className="text-xl font-bold">Welcome to EZPZ.</h1>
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
                placeholder="m@example.com"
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
        </div>
      </form>
    </div>
  );
}
