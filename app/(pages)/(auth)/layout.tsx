// "use client";

import { CaptchaWrapper } from "@components/captcha";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scaleward | Your Business Simplified",
  description:
    "Scaleward is a platform for creating and managing your business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CaptchaWrapper>
      <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </CaptchaWrapper>
  );
}
