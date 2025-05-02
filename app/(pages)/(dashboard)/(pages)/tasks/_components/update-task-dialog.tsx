"use client";

import { useEffect, useState } from "react";
import { Edit } from "lucide-react";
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
} from "@components/ui";
import { statuses, priorities, types } from "@constants/task-and-request";
import { useUpdateTask } from "@tasks/_hooks";
import { Task } from "@tasks/_types";

// Define the validation schema with Zod
const updateTaskFormSchema = z.object({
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
  estimation_lower_bound: z.coerce.number().optional(),
  estimation_upper_bound: z.coerce.number().optional(),
  finished_note: z.string().optional(),
});

// Type for the form values
type UpdateTaskFormValues = z.infer<typeof updateTaskFormSchema>;

export type UpdateTaskDialogProps = {
  data: Omit<Task, "assignees">;
  trigger?: React.ReactNode;
  onTaskUpdated?: () => void;
};

export function UpdateTaskDialog({
  data,
  trigger,
  onTaskUpdated,
}: UpdateTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const { activeProject } = useProjectStore();
  const { mutate: updateTask, isPending } = useUpdateTask();

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<UpdateTaskFormValues>({
    resolver: zodResolver(updateTaskFormSchema),
    defaultValues: data,
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  // Handle select changes
  const handleSelectChange = (
    field: keyof UpdateTaskFormValues,
    value: string
  ) => {
    setValue(field, value as any);
  };

  const onSubmit = (newData: UpdateTaskFormValues) => {
    const updateData = {
      project__uuid: activeProject?.uuid ?? "",
      uuid: data.uuid,
      ...newData,
    };

    updateTask(updateData, {
      onSuccess: () => {
        reset();
        setOpen(false);

        if (onTaskUpdated) {
          onTaskUpdated();
        }
      },
    });
  };

  return (
    <div onClick={(event) => event.stopPropagation()}>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {trigger || (
            <Button size="sm">
              <Edit className="mr-2 h-4 w-4" />
              Edit Task
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-[600px]">
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Update Task</DialogTitle>
              <DialogDescription>
                Make changes to the task details below.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input
                  id="title"
                  className="col-span-3"
                  {...register("title")}
                />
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
                  value={data.task_status}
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
                  value={data.priority}
                  onValueChange={(value) =>
                    handleSelectChange("priority", value)
                  }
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
                      {priorities["high"].icon}
                      High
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
                  value={data.task_type}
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
                  value={data.complexity}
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
                <Label htmlFor="rough_estimation" className="text-right">
                  Estimation (hours)
                </Label>
                <div className="col-span-3 flex items-center gap-2">
                  <Input
                    id="estimation_lower_bound"
                    type="number"
                    className="w-1/2"
                    {...register("estimation_lower_bound")}
                  />{" "}
                  -
                  <Input
                    id="estimation_upper_bound"
                    type="number"
                    className="w-1/2"
                    {...register("estimation_upper_bound")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="finished_note" className="text-right pt-2">
                  Completed Note
                </Label>
                <Textarea
                  id="finished_note"
                  className="col-span-3"
                  rows={2}
                  {...register("finished_note")}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Updating..." : "Update Task"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
