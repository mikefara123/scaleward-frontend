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
  DropdownMenuItem,
  DropdownMenuSeparator,
  Input,
  Label,
  Textarea,
} from "@components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { PERMISSIONS, usePermissions } from "@lib/permissions";
import { cn } from "@lib/utils";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useCreateProject } from "../_hooks";
import { CreateProjectFormData } from "../_types";

const schema = z.object({
  name: z
    .string()
    .min(1, { error: "Name must be at least one character" })
    .max(255, { error: "Name must be less than 255 characters" }),
  software_introduction: z
    .string()
    .min(2, { error: "Software introduction is required" })
    .max(1000, {
      error: "Software introduction must be less than 1000 characters",
    }),
});

export const CreateProjectModal = () => {
  const [open, setOpen] = useState(false);
  const { mutate: createProject, isPending } = useCreateProject();
  const { hasPermission } = usePermissions();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateProjectFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      software_introduction: "",
    },
  });

  const onSubmit = (data: CreateProjectFormData) => {
    createProject(
      {
        ...data,
        status: "active",
      },
      {
        onSuccess: () => {
          setOpen(false);
          toast.success("Project created successfully");
        },
        onError: (error: any) => {
          toast.error(
            error.response?.data?.result?.detail || "Failed to create project"
          );
        },
      }
    );
  };

  const createProjectPermission = hasPermission([PERMISSIONS.ADD_PROJECT]);

  if (!createProjectPermission) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        if (!open) {
          reset();
        }
        setOpen(open);
      }}
    >
      <DialogTrigger asChild>
        <div>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            className="gap-2 p-2 cursor-pointer"
            onSelect={(e) => e.preventDefault()}
          >
            <div className="bg-accent hover:bg-accent-foreground text-accent-foreground hover:text-accent-foreground flex size-6 items-center justify-center rounded-full border">
              <Plus className="size-4 hover:text-accent-foreground" />
            </div>
            <div className="font-medium">Create Project</div>
          </DropdownMenuItem>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new project.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name">Name</Label>
              <div className="col-span-3">
                <Input
                  id="name"
                  {...register("name")}
                  className={cn(errors.name && "border-red-500")}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="software_introduction">
                Software Introduction
              </Label>
              <div className="col-span-3">
                <Textarea
                  id="software_introduction"
                  {...register("software_introduction")}
                  className={cn(
                    errors.software_introduction && "border-red-500"
                  )}
                  rows={3}
                />
                {errors.software_introduction && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.software_introduction.message}
                  </p>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create Project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
