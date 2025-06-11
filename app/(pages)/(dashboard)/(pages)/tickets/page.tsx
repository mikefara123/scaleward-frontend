import { PagesLayout } from "@layout";
import { TicketContainer } from "@tickets/_components";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support Tickets | Scaleward",
  description:
    "View and manage your support tickets, track issue resolution, and get help from the Scaleward support team.",
  keywords: [
    "support tickets",
    "help desk",
    "customer support",
    "issue tracking",
    "technical support",
  ],
};

export default function TicketsPage() {
  return (
    <PagesLayout className="gap-4">
      <TicketContainer />
    </PagesLayout>
  );
}
