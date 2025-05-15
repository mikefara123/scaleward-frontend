export type Ticket = {
  id: number;
  user: number;
  uuid: string;
  subject: string;
  created_at: string;
  updated_at: string;
  status: "opened" | "closed" | "answered";
};

export type CreateTicket = {
  subject: string;
  content: string;
  attachment: File | null;
};

export type TicketMessage = {
  id: number;
  uuid: string;
  ticket: number;
  ticket_uuid: string;
  user: number;
  content: string;
  attachment?: string;
  created_at: string;
};
