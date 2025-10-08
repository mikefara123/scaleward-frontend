import { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: {
    template: "%s | Scaleward",
    default: "Scaleward - Project Management & Team Collaboration",
  },
  description:
    "Streamline your project management with Scaleward. Track tasks, manage requests, collaborate with your team, and deliver projects on time.",
  keywords: [
    "project management",
    "team collaboration",
    "task tracking",
    "request management",
    "productivity",
    "scaleward",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://scaleward.ai",
    siteName: "Scaleward",
  },
  alternates: {
    canonical: "/",
  },
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen flex flex-col">{children}</div>;
}
