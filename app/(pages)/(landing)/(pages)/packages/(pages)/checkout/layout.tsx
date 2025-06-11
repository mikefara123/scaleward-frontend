import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | Scaleward",
  description:
    "Complete your purchase and get started with Scaleward. Secure payment processing for your selected plan.",
  keywords: [
    "checkout",
    "payment",
    "purchase",
    "subscription",
    "secure payment",
    "billing",
  ],
  robots: "noindex, nofollow", // Prevent indexing of checkout pages
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
