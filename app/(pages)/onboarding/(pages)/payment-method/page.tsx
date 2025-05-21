import { Metadata } from "next";
import { PaymentMethodContainer } from "./_components";

export const metadata: Metadata = {
  title: "Payment Method | Onboarding | EZPZ",
  description: "Set up your payment method to start using EZPZ services",
};

export default function PaymentMethodPage() {
  return (
    <div className="flex h-[calc(100vh-var(--header-height))] w-full flex-col">
      <PaymentMethodContainer />
    </div>
  );
}
