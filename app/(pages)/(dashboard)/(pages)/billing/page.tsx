import { PagesLayout } from "@layout";
import {
  BillingManagement,
  CreditBalance,
  CreditTransactions,
  CurrentPlan,
  InvoiceHistory,
  PaymentMethods,
} from "./_components";

export default function BillingPage() {
  return (
    <PagesLayout
      className="gap-4"
      title="Billing & Subscription"
      headerActions={<BillingManagement />}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 flex flex-col gap-4">
          <CurrentPlan />
          <InvoiceHistory />
        </div>

        <div className="flex flex-col gap-4">
          <CreditBalance />
          <PaymentMethods />
          <CreditTransactions />
        </div>
      </div>
    </PagesLayout>
  );
}
