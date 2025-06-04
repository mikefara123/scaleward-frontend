import { Button } from "@components/ui";
import { CookieStore } from "@lib/cookie-store";
import { useSendOtp } from "@login/_hooks";
import { useEffect, useState } from "react";

const OtpTimer = ({ email }: { email: string }) => {
  const [remainingTime, setRemainingTime] = useState(
    parseInt(CookieStore.get("otp_duration_as_seconds") || "0") || 0
  );
  const { isPending, mutateAsync: sendOtp } = useSendOtp();

  useEffect(() => {
    if (remainingTime <= 0) {
      CookieStore.remove("otp_duration_as_seconds");
      return;
    }

    const interval = setInterval(() => {
      setRemainingTime((prevTime) => {
        const newTime = prevTime - 1;

        // Update the cookie with the new time
        if (newTime >= 0) {
          CookieStore.set("otp_duration_as_seconds", newTime.toString());
        }

        return newTime;
      });
    }, 1000);

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, [remainingTime === 0]); // Only re-run if the timer reaches zero

  const handleSendOtp = async () => {
    if (remainingTime > 0 || isPending) return;

    try {
      await sendOtp({ email });
      const newDuration = parseInt(
        CookieStore.get("otp_duration_as_seconds") || "240"
      );
      setRemainingTime(newDuration);
    } catch (error) {
      console.error("Failed to send OTP:", error);
    }
  };

  const convertToMinutesAndSeconds = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <Button
      variant="link"
      disabled={remainingTime > 0 || isPending}
      onClick={handleSendOtp}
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
};

export default OtpTimer;
