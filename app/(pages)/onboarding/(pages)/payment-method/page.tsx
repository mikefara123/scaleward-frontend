import { PaymentMethodContainer } from "./_components";

export default function PaymentMethodPage() {
  return (
    <div className="flex h-[calc(100vh-var(--header-height))] w-full flex-col">
      <PaymentMethodContainer />
    </div>
  );
}
