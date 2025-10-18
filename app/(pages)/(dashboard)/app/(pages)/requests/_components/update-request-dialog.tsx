"use client";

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
import { priorities, statuses, types } from "@constants/task-and-request";
import { zodResolver } from "@hookform/resolvers/zod";
import { useIsMobile } from "@hooks/use-mobile";
import { usePermissions } from "@lib/permissions";
import { cn } from "@lib/utils";
import { useUpdateRequest } from "@requests/_hooks";
import { Request, UpdateRequestInput } from "@requests/_types";
import { useProjectStore } from "@store/useProjectStore";
import { Edit, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

// Define the validation schema with Zod
const updateRequestFormSchema = z.object({
  title: z
    .string()
    .min(1, { error: "Title must be at least one character" })
    .max(255, { error: "Title must be less than 255 characters" }),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "critical"] as const),
  status: z.enum([
    "draft",
    "toDo",
    "inReview",
    "pending",
    "inProgress",
    "completed",
    "cancelled",
  ] as const),
  request_type: z.enum([
    "issue",
    "feature",
    "optimization",
    "setup",
    "bug",
    "other",
  ] as const),
  complexity: z.enum(["small", "medium", "large", "epic"] as const),
  estimation_lower_bound: z.number().min(0).optional(),
  estimation_upper_bound: z.number().min(0).optional(),
});

// Type for the form values
type UpdateRequestFormValues = z.infer<typeof updateRequestFormSchema>;

export interface UpdateRequestDialogProps {
  data: Request;
  trigger?: React.ReactNode;
  onRequestUpdated?: () => void;
}

export function UpdateRequestDialog({
  data,
  trigger,
  onRequestUpdated,
}: UpdateRequestDialogProps) {
  const [open, setOpen] = useState(false);
  const { activeProject } = useProjectStore();
  const { isProjectManager } = usePermissions();

  const { mutate: updateRequest, isPending } = useUpdateRequest();
  const isMobile = useIsMobile();

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<UpdateRequestFormValues>({
    resolver: zodResolver(updateRequestFormSchema),
    defaultValues: data,
  });

  useEffect(() => {
    reset(data);
  }, [data]);

  // Handle select changes
  const handleSelectChange = (
    field: keyof UpdateRequestFormValues,
    value: string
  ) => {
    setValue(field, value as any);
  };

  const onSubmit = (newData: UpdateRequestFormValues) => {
    const updateData: UpdateRequestInput = {
      project__uuid: activeProject?.uuid ?? "",
      uuid: data.uuid,
      title: newData.title,
      description: newData.description,
      priority: newData.priority,
      status: newData.status,
      request_type: newData.request_type,
      complexity: newData.complexity,
      estimation_lower_bound: newData.estimation_lower_bound,
      estimation_upper_bound: newData.estimation_upper_bound,
    };

    updateRequest(updateData, {
      onSuccess: () => {
        reset();
        setOpen(false);
        toast.success("Request updated successfully");

        if (onRequestUpdated) {
          onRequestUpdated();
        }
      },
      onError: (error) => {
        console.error("Error updating request:", error);
        toast.error("Failed to update request");
      },
    });
  };

  if (!isProjectManager) {
    return null;
  }

  return (
    <div onClick={(event) => event.stopPropagation()}>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {trigger ||
            (isMobile ? (
              <Button variant="ghost" size="sm" className="h-8">
                <Edit className="fill-muted-foreground stroke-white" />
              </Button>
            ) : (
              <Button size="sm" className="h-8">
                <Pencil className="mr-2 h-4 w-4" />
                Edit Request
              </Button>
            ))}
        </DialogTrigger>

        <DialogContent className="sm:max-w-[600px]">
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Update Request</DialogTitle>
              <DialogDescription>
                Update the details of this request.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <div className="col-span-3">
                  <Input
                    id="title"
                    {...register("title")}
                    className={cn(errors.title && "border-red-500")}
                  />
                  {errors.title && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.title.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Description
                </Label>
                <div className="col-span-3">
                  <Textarea
                    id="description"
                    {...register("description")}
                    className={cn(errors.description && "border-red-500")}
                    rows={3}
                  />
                  {errors.description && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.description.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">
                  Status
                </Label>
                <div className="col-span-3">
                  <Select
                    defaultValue={data.status}
                    onValueChange={(value) =>
                      handleSelectChange("status", value)
                    }
                  >
                    <SelectTrigger
                      className={cn(
                        errors.status && "border-red-500",
                        "w-full"
                      )}
                    >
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
                  {errors.status && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.status.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="priority" className="text-right">
                  Priority
                </Label>
                <div className="col-span-3">
                  <Select
                    defaultValue={data.priority}
                    onValueChange={(value) =>
                      handleSelectChange("priority", value)
                    }
                  >
                    <SelectTrigger
                      className={cn(
                        errors.priority && "border-red-500",
                        "w-full"
                      )}
                    >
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
                  {errors.priority && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.priority.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="request_type" className="text-right">
                  Request Type
                </Label>
                <div className="col-span-3">
                  <Select
                    defaultValue={data.request_type}
                    onValueChange={(value) =>
                      handleSelectChange("request_type", value)
                    }
                  >
                    <SelectTrigger
                      className={cn(
                        errors.request_type && "border-red-500",
                        "w-full"
                      )}
                    >
                      <SelectValue placeholder="Select request type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="issue">
                        {types["issue"].icon} Issue
                      </SelectItem>
                      <SelectItem value="feature">
                        {types["feature"].icon} Feature
                      </SelectItem>
                      <SelectItem value="optimization">
                        {types["optimization"].icon} Optimization
                      </SelectItem>
                      <SelectItem value="setup">
                        {types["setup"].icon} Setup
                      </SelectItem>
                      <SelectItem value="bug">
                        {types["bug"].icon} Bug
                      </SelectItem>
                      <SelectItem value="other">
                        {types["other"].icon} Other
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.request_type && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.request_type.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="complexity" className="text-right">
                  Complexity
                </Label>
                <div className="col-span-3">
                  <Select
                    defaultValue={data.complexity}
                    onValueChange={(value) =>
                      handleSelectChange("complexity", value)
                    }
                  >
                    <SelectTrigger
                      className={cn(
                        errors.complexity && "border-red-500",
                        "w-full"
                      )}
                    >
                      <SelectValue placeholder="Select complexity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="epic">Epic</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.complexity && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.complexity.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="estimation" className="text-right">
                  Estimation (hours)
                </Label>
                <div className="col-span-3 flex items-center gap-2">
                  <Input
                    id="estimation_lower_bound"
                    type="number"
                    {...register("estimation_lower_bound", {
                      valueAsNumber: true,
                    })}
                    placeholder="Min"
                    className={cn(
                      errors.estimation_lower_bound && "border-red-500"
                    )}
                  />
                  <span>-</span>
                  <Input
                    id="esatimation_upper_bound"
                    type="number"
                    {...register("estimation_upper_bound", {
                      valueAsNumber: true,
                    })}
                    placeholder="Max"
                    className={cn(
                      errors.estimation_upper_bound && "border-red-500"
                    )}
                  />
                  {(errors.estimation_lower_bound ||
                    errors.estimation_upper_bound) && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.estimation_lower_bound?.message ||
                        errors.estimation_upper_bound?.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Updating..." : "Update Request"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
