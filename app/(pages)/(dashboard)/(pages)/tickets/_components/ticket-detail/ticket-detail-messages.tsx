import { useEffect, useRef } from "react";
import { ScrollArea } from "@components/ui";
import { useGetTicketMessages } from "@tickets/_hooks";
import { MessageSquare } from "lucide-react";
import { TicketMessage } from "@tickets/_types";
import TicketDetailMessage from "./ticket-detail-message-item";
import { useGetProfile } from "@profile/_hooks";

function TicketDetailMessages({ uuid }: { uuid: string }) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { data: profile } = useGetProfile();
  const { data: ticketMessages } = useGetTicketMessages(uuid);
  const messages = ticketMessages?.result || [];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const isCurrentUser = (message: TicketMessage) =>
    message.user === profile?.result?.id;

  if (messages.length === 0)
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <MessageSquare className="h-12 w-12 text-muted-foreground/60 mb-4" />
        <h3 className="text-lg font-medium">No messages yet</h3>
      </div>
    );

  return (
    <ScrollArea className="h-full max-h-[calc(100vh-300px)]">
      <div className="px-6 py-4 flex flex-col gap-4">
        {messages.map((message: TicketMessage) => (
          <TicketDetailMessage
            key={message.id}
            message={message}
            isCurrentUser={isCurrentUser(message)}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  );
}

export default TicketDetailMessages;
