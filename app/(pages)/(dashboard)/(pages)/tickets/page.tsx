"use client";
import { TicketsList, TicketDetail } from "@tickets/_components";
import { useState } from "react";

export default function TicketsPage() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);

  const handleTicketClick = (uuid: string) => {
    setSelectedTicket((prev) => (prev === uuid ? null : uuid));
  };

  return (
    <div className="container mx-auto py-6 space-y-8">
      <h1 className="text-3xl font-bold">Tickets</h1>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-5 xl:col-span-4">
          <TicketsList
            selectedTicket={selectedTicket}
            onTicketClick={handleTicketClick}
          />
        </div>
        {selectedTicket && (
          <div className="col-span-12 lg:col-span-7 xl:col-span-8">
            <TicketDetail uuid={selectedTicket} />
          </div>
        )}
      </div>
    </div>
  );
}
