"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@/app/_components/ui";
import { useGetTicketMessages, useGetTicketDetail } from "@tickets/_hooks";
import { Ticket } from "@tickets/_types";
import { formatDistanceToNow } from "date-fns";
import TicketDetailInput from "./ticket-detail-Input";
import TicketDetailMessages from "./ticket-detail-messages";

export function TicketDetail({ uuid }: { uuid: string }) {
  const { data, isLoading: isTicketDetailLoading } = useGetTicketDetail(uuid);
  const { isLoading: isTicketMessagesLoading } = useGetTicketMessages(uuid);

  // Get ticket from the response
  const ticket = data?.result as Ticket | undefined;
  const isLoading = isTicketDetailLoading || isTicketMessagesLoading;

  if (isLoading) return <Skeleton className="h-full w-full" />;

  return (
    <Card className="shadow-none h-full flex flex-col">
      <CardHeader className="px-6 pb-4 border-b border-border/30 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-semibold">
              {ticket?.subject}
            </CardTitle>
            {ticket?.created_at && (
              <CardDescription className="mt-1 flex items-center gap-2">
                <span>
                  Created{" "}
                  {formatDistanceToNow(new Date(ticket.created_at), {
                    addSuffix: true,
                  })}
                </span>
              </CardDescription>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-grow p-0 overflow-hidden relative">
        <TicketDetailMessages uuid={uuid} />
      </CardContent>

      <CardFooter>
        <TicketDetailInput uuid={uuid} />
      </CardFooter>
    </Card>
  );
}
