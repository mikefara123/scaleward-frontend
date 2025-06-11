import { Metadata } from "next";
import { PaymentMethodContainer } from "./_components";

export const metadata: Metadata = {
  title: "Payment Method | Onboarding | Scaleward",
  description: "Set up your payment method to start using Scaleward services",
};

export default function PaymentMethodPage() {
  return (
    <div className="flex w-full flex-col">
      <PaymentMethodContainer />
    </div>
  );
}
