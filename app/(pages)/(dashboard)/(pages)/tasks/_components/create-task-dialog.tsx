"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useProjectStore } from "@store/useProjectStore";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  Avatar,
  AvatarFallback,
} from "@components/ui";
import { statuses, priorities, types } from "@constants/task-and-request";
import { AssignUserPopover } from "@tasks/_components";
import { useCreateTask } from "@tasks/_hooks/";
import { useGetProjectAssignedUsers } from "@projects/_hooks";
import { usePermissions } from "@lib/permissions";

// Define the validation schema with Zod
const createTaskFormSchema = z.object({
  title: z
    .string()
    .min(1, "Title must be at least one character")
    .max(255, "Title must be less than 255 characters"),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "critical"] as const),
  task_status: z.enum([
    "toDo",
    "inReview",
    "pending",
    "inProgress",
    "completed",
    "cancelled",
  ] as const),
  task_type: z.enum([
    "issue",
    "feature",
    "optimization",
    "setup",
    "bug",
    "other",
  ] as const),
  complexity: z.enum(["small", "medium", "large", "epic"] as const),
  estimation_lower_bound: z.coerce.number().min(0).optional(),
  estimation_upper_bound: z.coerce.number().min(0).optional(),
  finished_note: z.string().optional(),
});

// Type for the form values
type CreateTaskFormValues = z.infer<typeof createTaskFormSchema>;

type CreateTaskDialogProps = {
  trigger?: React.ReactNode;
  onTaskCreated?: () => void;
  requestUuid?: string;
  parentId?: string | number | null;
  requestId?: string | number | null;
};

export function CreateTaskDialog({
  requestUuid,
  parentId = null,
  requestId = null,
  trigger,
  onTaskCreated,
}: CreateTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const { activeProject } = useProjectStore();
  const { mutate: createTask, isPending } = useCreateTask();
  const [assignees, setAssignees] = useState<(number | string)[]>([]);
  const { data: projectAssignedUsers } = useGetProjectAssignedUsers();
  const { hasPermission } = usePermissions();

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskFormSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
      task_status: "toDo",
      task_type: "issue",
      complexity: "medium",
    },
  });

  // Handle select changes
  const handleSelectChange = (
    field: keyof CreateTaskFormValues,
    value: string
  ) => {
    setValue(field, value as any);
  };

  const onSubmit = (data: CreateTaskFormValues) => {
    if (!activeProject?.uuid) {
      toast.error("No active project selected");
      return;
    }

    createTask(
      {
        ...data,
        request_uuid: requestUuid,
        assignees,
        request: requestId,
        parent: parentId,
      },
      {
        onSuccess: () => {
          reset();
          setOpen(false);

          if (onTaskCreated) {
            onTaskCreated();
          }
        },
      }
    );
  };

  if (
    (!parentId && !hasPermission(["add_task"])) ||
    (parentId && !hasPermission(["add_sub_task"]))
  ) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Create Task
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create New Task</DialogTitle>
            <DialogDescription>
              Enter the details for your new task.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="finished-note" className="text-right">
                Assignees
              </Label>
              <div className="col-span-3 flex justify-between">
                {assignees.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {assignees.map((assignee) => {
                      const user = projectAssignedUsers?.result.find(
                        (user) => user.user.id === assignee
                      )?.user;
                      return (
                        <div key={user?.id} className="flex items-center gap-1">
                          <Avatar className="size-8">
                            <AvatarFallback className="text-xs text-muted-foreground size-8">
                              {user?.first_name[0]?.toUpperCase()}
                              {user?.last_name?.[0]?.toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs">{user?.email}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
                <AssignUserPopover
                  assignees={assignees}
                  setAssignees={setAssignees}
                  alignPopover={assignees.length <= 0 ? "start" : "end"}
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input id="title" className="col-span-3" {...register("title")} />
              {errors.title && (
                <p className="text-red-500 text-sm col-start-2 col-span-3">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="description" className="text-right pt-2">
                Description
              </Label>
              <Textarea
                id="description"
                className="col-span-3"
                rows={3}
                {...register("description")}
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
              <Select
                defaultValue="toDo"
                onValueChange={(value) =>
                  handleSelectChange("task_status", value)
                }
              >
                <SelectTrigger className="col-span-3 w-full">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="toDo">
                    {statuses["toDo"].icon} To Do
                  </SelectItem>
                  <SelectItem value="inProgress">
                    {statuses["inProgress"].icon} In Progress
                  </SelectItem>
                  <SelectItem value="inReview">
                    {statuses["inReview"].icon} In Review
                  </SelectItem>
                  <SelectItem value="pending">
                    {statuses["pending"].icon} Pending
                  </SelectItem>
                  <SelectItem value="completed">
                    {statuses["completed"].icon} Completed
                  </SelectItem>
                  <SelectItem value="cancelled">
                    {statuses["cancelled"].icon} Cancelled
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="priority" className="text-right">
                Priority
              </Label>
              <Select
                defaultValue="medium"
                onValueChange={(value) => handleSelectChange("priority", value)}
              >
                <SelectTrigger className="col-span-3 w-full">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">
                    {priorities["low"].icon} Low
                  </SelectItem>
                  <SelectItem value="medium">
                    {priorities["medium"].icon} Medium
                  </SelectItem>
                  <SelectItem value="high">
                    {priorities["high"].icon} High
                  </SelectItem>
                  <SelectItem value="critical">
                    {priorities["critical"].icon} Critical
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="type" className="text-right">
                Type
              </Label>
              <Select
                defaultValue="issue"
                onValueChange={(value) =>
                  handleSelectChange("task_type", value)
                }
              >
                <SelectTrigger className="col-span-3 w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="feature">
                    {types.feature.icon} Feature
                  </SelectItem>
                  <SelectItem value="issue">
                    {types.issue.icon} Issue
                  </SelectItem>
                  <SelectItem value="optimization">
                    {types.optimization.icon} Optimization
                  </SelectItem>
                  <SelectItem value="setup">
                    {types.setup.icon} Setup
                  </SelectItem>
                  <SelectItem value="bug">{types.bug.icon} Bug</SelectItem>
                  <SelectItem value="other">
                    {types.other.icon} Other
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="complexity" className="text-right">
                Complexity
              </Label>
              <Select
                defaultValue="medium"
                onValueChange={(value) =>
                  handleSelectChange("complexity", value)
                }
              >
                <SelectTrigger className="col-span-3 w-full">
                  <SelectValue placeholder="Select complexity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                  <SelectItem value="epic">Epic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lower-bound" className="text-right">
                Estimation
              </Label>
              <div className="flex items-center gap-2 col-span-3">
                <Input
                  id="lower-bound"
                  type="number"
                  className="col-span-3"
                  {...register("estimation_lower_bound")}
                />{" "}
                -
                <Input
                  id="upper-bound"
                  type="number"
                  className="col-span-3"
                  {...register("estimation_upper_bound")}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create Task"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
