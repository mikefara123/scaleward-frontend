"use client";
import { PagesLayout } from "@layout";
import { TicketDetail, TicketsList } from "@tickets/_components";
import { useState } from "react";

export default function TicketsPage() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);

  const handleTicketClick = (uuid: string) => {
    setSelectedTicket((prev) => (prev === uuid ? null : uuid));
  };

  return (
    <PagesLayout className="gap-4">
      <div className="flex-1 grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-5 xl:col-span-4 max-h-[590px]">
          <TicketsList
            selectedTicket={selectedTicket}
            onTicketClick={handleTicketClick}
          />
        </div>
        {selectedTicket && (
          <div className="col-span-12 lg:col-span-7 xl:col-span-8 max-h-[590px]">
            <TicketDetail uuid={selectedTicket} />
          </div>
        )}
      </div>
    </PagesLayout>
  );
}
