"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  Avatar,
  AvatarFallback,
  Button,
  Input,
  Spinner,
} from "@components/ui";
import { Check, UserPlus } from "lucide-react";
import { useGetProjectAssignedUsers } from "@projects/_hooks";
import { useEffect, useState } from "react";

export function AssignUserPopover({
  assignees,
  setAssignees,
  trigger,
  onPopoverClose,
  isLoading,
  alignPopover = "end",
}: {
  // Because of the use of the subTaskAssignees, we need to use the type (string | number)[]
  trigger?: React.ReactNode;
  assignees: (string | number)[];
  setAssignees: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  onPopoverClose?: () => void;
  isLoading?: boolean;
  alignPopover?: "start" | "end" | "center";
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [initialAssignees, setInitialAssignees] = useState<(number | string)[]>(
    []
  );
  const {
    data: projectAssignedUsers,
    isLoading: isLoadingProjectAssignedUsers,
  } = useGetProjectAssignedUsers();

  useEffect(() => {
    setInitialAssignees([...assignees]);
  }, []);

  const filteredUsers = projectAssignedUsers?.result.filter(
    (user) =>
      user.user.first_name.toLowerCase().includes(search.toLowerCase()) ||
      user.user.last_name.toLowerCase().includes(search.toLowerCase())
  );

  // Handle user click
  const handleUserClick = (userId: number) => {
    setAssignees((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      const haveAssigneesChanged =
        assignees.length !== initialAssignees.length ||
        assignees.some((id) => !initialAssignees.includes(id));

      if (haveAssigneesChanged) {
        onPopoverClose?.();
      }
    }
    setOpen(isOpen);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        {trigger || (
          <Button variant="ghost" size="icon" disabled={isLoading}>
            {isLoading ? (
              <Spinner className="size-4" />
            ) : (
              <UserPlus className="size-4" />
            )}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent align={alignPopover} className="p-0">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 px-2 pt-4">
            <span className="text-sm font-medium">Select assignees</span>
            <div>
              <Input
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          {isLoadingProjectAssignedUsers ? (
            <div className="flex items-center justify-center h-full p-4">
              <Spinner />
            </div>
          ) : (
            <div className="flex flex-col">
              {filteredUsers?.map((user) => (
                <div
                  key={user.id}
                  className="relative flex items-center gap-2 cursor-pointer py-2 px-8 hover:bg-muted"
                  onClick={() => handleUserClick(user.user.id)}
                >
                  {assignees.some((id) => id === user.user.id) && (
                    <Check
                      size={16}
                      className="absolute text-blue-500 left-2 top-1/2 -translate-y-1/2"
                    />
                  )}
                  <Avatar className="size-8">
                    <AvatarFallback className="size-8 text-xs text-muted-foreground">
                      {user.user.first_name?.[0]?.toUpperCase()}
                      {user.user.last_name?.[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  {user.user.first_name} {user.user.last_name}
                </div>
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
