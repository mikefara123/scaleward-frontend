"use client";

import {
  Badge,
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@components/ui";
import { Bell } from "lucide-react";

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
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex">
            <Button variant="ghost" size="icon" className="relative" disabled>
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
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>Notifications (Coming Soon)</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
