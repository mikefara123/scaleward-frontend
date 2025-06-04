"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import Logo from "@components/layout/_components/logo";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@components/ui";
import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import { useRouter, useSearchParams } from "next/navigation";
import { useVerifyOtp } from "../_hooks";
import OtpTimer from "./otp-timer";

const schema = z.object({
  otp: z.string().length(6, { message: "OTP must be 6 characters" }),
});

type VerifyOtpFormData = z.infer<typeof schema>;

export function VerifyOtpForm() {
  const { mutateAsync: verifyOtp, isPending } = useVerifyOtp();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const otp = searchParams.get("otp");
  const router = useRouter();

  const form = useForm<VerifyOtpFormData>({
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
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-2 font-medium">
              <div className="flex items-center justify-center">
                <Logo />
              </div>
              <span className="sr-only">Scaleward Inc.</span>
            </div>
            <h1 className="text-xl font-bold">Verify your OTP</h1>
          </div>
          <div className="flex flex-col gap-6">
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-2 justify-between">
                    <FormLabel>OTP</FormLabel>
                    <OtpTimer email={email!} />
                  </div>
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
        </form>
      </Form>
    </div>
  );
}
