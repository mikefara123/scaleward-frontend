"use client";

import { useMemo, useState } from "react";
import { InboxIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  ScrollArea,
  Skeleton,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@components/ui";
import { cn } from "@lib/utils";
import { format } from "date-fns";
import { CreateTicketDialog } from "./create-ticket-dialog";
import { useGetTickets } from "@tickets/_hooks";

export function TicketsList({
  selectedTicket,
  onTicketClick,
}: {
  selectedTicket: string | null;
  onTicketClick: (uuid: string) => void;
}) {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const offset = (page - 1) * pageSize;

  const { data, isLoading } = useGetTickets({
    offset,
    limit: pageSize,
  });

  const tickets = data?.result?.results || [];
  const count = data?.result?.count || 0;

  const totalPages = useMemo(
    () => Math.ceil(count / pageSize),
    [count, pageSize]
  );

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  // Generate pagination items
  const paginationItems = useMemo(() => {
    const items = [];
    const maxVisiblePages = 3;

    // Show first page, last page, and pages around current page
    if (totalPages <= maxVisiblePages) {
      // If we have fewer pages than max visible, show all pages
      for (let i = 1; i <= totalPages; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink
              isActive={page === i}
              onClick={() => handlePageChange(i)}
              className={page === i ? "pointer-events-none" : "cursor-pointer"}
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }
    } else {
      // Show first page
      items.push(
        <PaginationItem key={1}>
          <PaginationLink
            isActive={page === 1}
            onClick={() => handlePageChange(1)}
            className={page === 1 ? "pointer-events-none" : "cursor-pointer"}
          >
            1
          </PaginationLink>
        </PaginationItem>
      );

      // Show ellipsis if current page is not near the start
      if (page > 3) {
        items.push(
          <PaginationItem key="start-ellipsis">
            <PaginationEllipsis />
          </PaginationItem>
        );
      }

      // Show pages around current page
      const startPage = Math.max(2, page - 1);
      const endPage = Math.min(totalPages - 1, page + 1);

      for (let i = startPage; i <= endPage; i++) {
        if (i > 1 && i < totalPages) {
          items.push(
            <PaginationItem key={i}>
              <PaginationLink
                isActive={page === i}
                onClick={() => handlePageChange(i)}
                className={
                  page === i ? "pointer-events-none" : "cursor-pointer"
                }
              >
                {i}
              </PaginationLink>
            </PaginationItem>
          );
        }
      }

      // Show ellipsis if current page is not near the end
      if (page < totalPages - 2) {
        items.push(
          <PaginationItem key="end-ellipsis">
            <PaginationLink className="pointer-events-none">
              <span>...</span>
            </PaginationLink>
          </PaginationItem>
        );
      }

      // Show last page
      items.push(
        <PaginationItem key={totalPages}>
          <PaginationLink
            isActive={page === totalPages}
            onClick={() => handlePageChange(totalPages)}
            className={
              page === totalPages ? "pointer-events-none" : "cursor-pointer"
            }
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return items;
  }, [page, totalPages]);

  return (
    <Card className="overflow-hidden shadow-none gap-0 h-full">
      <CardHeader className="px-6 pb-4 border-b border-border/30">
        <CardTitle>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-bold">Tickets</span>
            <CreateTicketDialog
              onTicketCreated={(uuid) => onTicketClick(uuid)}
            />
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0 flex-grow overflow-hidden relative">
        <ScrollArea className="h-full">
          {isLoading ? (
            <div className="space-y-3 p-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-2">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-3 w-[120px]" />
                  </div>
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              ))}
            </div>
          ) : tickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <InboxIcon className="h-12 w-12 text-muted-foreground/60 mb-4" />
              <h3 className="text-lg font-medium">No tickets found</h3>
              <p className="text-muted-foreground mt-1 max-w-md">
                There are no tickets to display. Create your first ticket to get
                started.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border/30">
              {tickets.map((ticket) => (
                <li
                  key={ticket.id}
                  className={cn(
                    "px-6 py-4 transition-colors cursor-pointer",
                    selectedTicket !== ticket.uuid && "hover:bg-muted",
                    selectedTicket === ticket.uuid && "bg-primary/10"
                  )}
                  onClick={() => onTicketClick(ticket.uuid)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-foreground font-medium">
                        {ticket.subject}
                      </span>
                      {ticket.created_at && (
                        <span className="text-xs text-muted-foreground mt-1">
                          {format(ticket?.created_at, "dd MMM yyyy")}
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        ticket.status === "opened"
                          ? "bg-blue-50 text-blue-600"
                          : ticket.status === "closed"
                          ? "bg-red-50 text-red-600"
                          : "bg-green-50 text-green-600"
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>
      </CardContent>

      {totalPages > 1 && (
        <CardFooter className="px-6 py-4 border-t border-border/30">
          <Pagination className="w-full">
            <PaginationContent className="flex flex-col items-center w-full">
              <div className="flex items-center">
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => handlePageChange(page - 1)}
                    className={
                      page === 1
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
                {paginationItems}
                <PaginationItem>
                  <PaginationNext
                    onClick={() => handlePageChange(page + 1)}
                    className={
                      page === totalPages
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </div>

              <div className="text-xs text-muted-foreground">
                Showing {Math.min(count, (page - 1) * pageSize + 1)} to{" "}
                {Math.min(count, page * pageSize)} of {count} tickets
              </div>
            </PaginationContent>
          </Pagination>
        </CardFooter>
      )}
    </Card>
  );
}
