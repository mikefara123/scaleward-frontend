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
import { useUpdateTask } from "../_hooks/useUpdateTask";
import { toast } from "sonner";

export function AssignUserPopover({
  taskUuid,
  taskAssignees,
  trigger,
}: {
  taskUuid: string;
  // Because of the use of the subTaskAssignees, we need to use the type (string | number)[]
  taskAssignees: (string | number)[];
  trigger?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [initialAssignees, setInitialAssignees] = useState<(number | string)[]>(
    []
  );
  const [selectedUsers, setSelectedUsers] = useState<(number | string)[]>([]);
  const { data: projectAssignedUsers, isLoading } =
    useGetProjectAssignedUsers();
  const { mutate: updateTask, isPending: isUpdatingTask } = useUpdateTask();

  useEffect(() => {
    setSelectedUsers([...taskAssignees]);
    setInitialAssignees([...taskAssignees]);
  }, [taskAssignees]);

  const filteredUsers = projectAssignedUsers?.result.filter(
    (user) =>
      user.user.first_name.toLowerCase().includes(search.toLowerCase()) ||
      user.user.last_name.toLowerCase().includes(search.toLowerCase())
  );

  // Handle user click
  const handleUserClick = (userId: number) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      const haveAssigneesChanged =
        selectedUsers.length !== initialAssignees.length ||
        selectedUsers.some((id) => !initialAssignees.includes(id));

      if (haveAssigneesChanged) {
        updateTask(
          {
            uuid: taskUuid,
            assignees: selectedUsers,
          },
          {
            onSuccess: () => {
              toast.success("Task updated successfully");
            },
            onError: (error) => {
              console.error("Update error", error);
              toast.error("Failed to update task");
            },
          }
        );
      }
    }
    setOpen(isOpen);
  };
  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        {trigger || (
          <Button variant="ghost" size="icon" disabled={isUpdatingTask}>
            {isUpdatingTask ? (
              <Spinner className="size-4" />
            ) : (
              <UserPlus className="size-4" />
            )}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="p-0">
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
          {isLoading ? (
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
                  {selectedUsers.some((id) => id === user.user.id) && (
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
