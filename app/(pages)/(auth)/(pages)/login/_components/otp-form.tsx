"use client";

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
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { VerifyOtpFormData } from "../_types";
import { OtpTimer } from "./otp-timer";

const verifyOtpSchema = z.object({
  otp: z.string().length(6, { message: "OTP must be 6 characters" }),
});

type OtpFormProps = {
  onSubmit: (data: VerifyOtpFormData) => void;
  isLoading: boolean;
  defaultOtp?: string;
  userEmail: string;
  onResendOtp: () => void;
  onChangeEmail: () => void;
  shouldAnimate: boolean;
};

const fadeVariants = {
  enter: {
    opacity: 0,
  },
  center: {
    zIndex: 1,
    opacity: 1,
  },
};

const transition = {
  duration: 0.3,
  ease: "easeInOut",
};

export function OtpForm({
  onSubmit,
  isLoading,
  defaultOtp,
  userEmail,
  onResendOtp,
  onChangeEmail,
  shouldAnimate,
}: OtpFormProps) {
  const form = useForm<VerifyOtpFormData>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      otp: defaultOtp || "",
    },
  });

  return (
    <motion.div
      key="otp"
      variants={fadeVariants}
      initial={shouldAnimate ? "enter" : false}
      animate="center"
      transition={transition}
      className="w-full"
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-6">
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-2 justify-between">
                    <FormLabel>OTP</FormLabel>
                    <OtpTimer email={userEmail} onResend={onResendOtp} />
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
                onClick={onChangeEmail}
              >
                Change Email
              </Button>
              <Button type="submit" className="flex-1" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Verify"}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </motion.div>
  );
}
