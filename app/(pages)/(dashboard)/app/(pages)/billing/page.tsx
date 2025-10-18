import { PagesLayout } from "@layout";
import { Metadata } from "next";
import {
  BillingManagement,
  CreditBalance,
  CreditTransactions,
  CurrentPlan,
  InvoiceHistory,
  PackagesList,
  PaymentMethods,
} from "./_components";

export const metadata: Metadata = {
  title: "Billing & Subscription",
  description:
    "Manage your subscription plan, view billing history, track credit balance, and update payment methods in Scaleward.",
  keywords: [
    "billing",
    "subscription",
    "payment",
    "invoices",
    "credits",
    "payment methods",
    "plan management",
  ],
};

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

      {/* Available Packages Section */}
      <div className="mt-8">
        <PackagesList />
      </div>
    </PagesLayout>
  );
}
