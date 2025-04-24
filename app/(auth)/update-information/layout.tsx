import Providers from "@/app/_lib/providers";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EZPZ | Your Business Simplified",
  description: "Ezpz is a platform for creating and managing your business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <Providers>
        <div className="w-full max-w-sm">{children}</div>
      </Providers>
    </div>
  );
}
