"use client";

import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/ui";
import { routes } from "@constants/routes";
import { Bell } from "lucide-react";
import Link from "next/link";

// Mock notifications data - placeholder for future implementation
const mockNotifications = [
  { id: 1, message: "Task completed successfully", timestamp: "2h ago" },
  { id: 2, message: "New request assigned to you", timestamp: "4h ago" },
  { id: 3, message: "Project milestone reached", timestamp: "1d ago" },
  { id: 4, message: "Credit usage at 50%", timestamp: "2d ago" },
  { id: 5, message: "System maintenance scheduled", timestamp: "3d ago" },
];

type NotificationsDropdownProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function NotificationsDropdown({
  open,
  onOpenChange,
}: NotificationsDropdownProps) {
  const notificationCount = 0; // Hardcoded for now

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {notificationCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {notificationCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {mockNotifications.length > 0 ? (
          <>
            {mockNotifications.slice(0, 5).map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className="flex flex-col items-start gap-1 p-3"
              >
                <span className="text-sm">{notification.message}</span>
                <span className="text-xs text-muted-foreground">
                  {notification.timestamp}
                </span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link
                href={routes.notifications}
                className="w-full text-center cursor-pointer"
              >
                Show all notifications
              </Link>
            </DropdownMenuItem>
          </>
        ) : (
          <div className="p-4 text-center text-sm text-muted-foreground">
            No notifications
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
