"use client";

import { Button } from "@components/ui";
import { CookieStore } from "@lib/cookie-store";
import { useEffect, useState } from "react";
import { useSendOtp } from "../_hooks";

type OtpTimerProps = {
  email: string;
  onResend: () => void;
};

export function OtpTimer({ email, onResend }: OtpTimerProps) {
  const [remainingTime, setRemainingTime] = useState(
    parseInt(CookieStore.get("otp_duration_as_seconds") || "0") || 0
  );
  const { isPending } = useSendOtp();

  useEffect(() => {
    if (remainingTime <= 0) {
      CookieStore.remove("otp_duration_as_seconds");
      return;
    }

    const interval = setInterval(() => {
      setRemainingTime((prevTime) => {
        const newTime = prevTime - 1;
        if (newTime >= 0) {
          CookieStore.set("otp_duration_as_seconds", newTime.toString());
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [remainingTime === 0]);

  const convertToMinutesAndSeconds = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <Button
      variant="link"
      disabled={remainingTime > 0 || isPending}
      onClick={onResend}
      type="button"
      className="p-0 h-auto cursor-pointer"
    >
      {remainingTime > 0
        ? `${convertToMinutesAndSeconds(remainingTime)}`
        : isPending
        ? "Sending..."
        : "Resend OTP"}
    </Button>
  );
}
