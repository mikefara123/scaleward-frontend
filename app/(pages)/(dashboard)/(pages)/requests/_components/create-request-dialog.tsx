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
import { priorities } from "@constants/task-and-request";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePermissions } from "@lib/permissions";
import { cn } from "@lib/utils";
import { useProjectStore } from "@store/useProjectStore";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useCreateRequest } from "../_hooks";
import { Request } from "../_types";
// Define the validation schema with Zod
const requestFormSchema = z.object({
  title: z
    .string()
    .min(1, { error: "Title must be at least one character" })
    .max(255, { error: "Title must be less than 255 characters" }),
  description: z.string(),
  priority: z.enum(["low", "medium", "high", "critical"] as const),
});

// Type for the form values
type RequestFormValues = z.infer<typeof requestFormSchema>;

interface CreateRequestDialogProps {
  onRequestCreated?: () => void;
}

export function CreateRequestDialog({
  onRequestCreated,
}: CreateRequestDialogProps) {
  const [open, setOpen] = useState(false);
  const { mutate: createRequest, isPending } = useCreateRequest();
  const { isClient } = usePermissions();
  const [attachments, setAttachments] = useState<File[]>([]);

  const { activeProject } = useProjectStore();

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<RequestFormValues>({
    resolver: zodResolver(requestFormSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
    },
  });

  // Custom handler for priority select since it's not a standard input
  const handlePriorityChange = (value: string) => {
    setValue("priority", value as Request["priority"]);
  };

  const handleAttachmentsChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);
    setAttachments(files);
  };

  const onSubmit = (data: RequestFormValues) => {
    if (!isClient) return;

    if (!activeProject) {
      toast.error("No project selected");
      return;
    }

    createRequest(
      {
        ...data,
        project: activeProject.id,
        project__uuid: activeProject.uuid,
        attachments: attachments.length > 0 ? attachments : undefined,
      },
      {
        onSuccess: () => {
          // Reset form and close dialog
          reset();
          setOpen(false);
          setAttachments([]);

          // Notify parent component
          if (onRequestCreated) {
            onRequestCreated();
          }
        },
      }
    );
  };

  if (!isClient) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        if (!open) {
          reset();
          setAttachments([]);
        }
        setOpen(open);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="default" size="sm" className="h-8">
          <PlusIcon className="mr-2 h-4 w-4" />
          New Request
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create New Request</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new request for your project.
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
              <Label htmlFor="priority" className="text-right">
                Priority
              </Label>
              <div className="col-span-3">
                <Select
                  defaultValue="medium"
                  onValueChange={handlePriorityChange}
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
              <Label htmlFor="attachments" className="text-right">
                Attachments
              </Label>
              <div className="col-span-3">
                <Input
                  type="file"
                  id="attachments"
                  multiple
                  onChange={handleAttachmentsChange}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create Request"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
