import {
  CurrentPlan,
  InvoiceHistory,
  PaymentMethods,
  CreditBalance,
  CreditTransactions,
} from "./_components";
import { ScrollArea } from "@components/ui";

export default function BillingPage() {
  return (
    <ScrollArea className="h-full">
      <div className="container py-6 space-y-8">
        <h1 className="text-3xl font-bold">Billing & Subscription</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <CurrentPlan />
            <InvoiceHistory />
          </div>

          <div className="space-y-2">
            <CreditBalance />
            <PaymentMethods />
            <CreditTransactions />
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}
