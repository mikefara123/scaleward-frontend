import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing & Packages | Scaleward",
  description:
    "Choose the perfect Scaleward plan for your team. Simple, transparent pricing with features designed to scale with your business.",
  keywords: [
    "pricing",
    "packages",
    "plans",
    "subscription",
    "business plans",
    "team collaboration",
    "project management pricing",
  ],
};

export default function PackagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">{children}</div>
  );
}
