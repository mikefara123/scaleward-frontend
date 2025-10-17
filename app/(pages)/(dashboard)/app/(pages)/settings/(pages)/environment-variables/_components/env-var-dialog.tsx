"use client";

/**
 * Environment Variable Dialog Component
 * Handles both create and edit operations
 */

import { Button } from "@components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@components/ui/form";
import { Input } from "@components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useCreateEnvVar, useUpdateEnvVar } from "../_hooks";
import type { EnvironmentVariable } from "../_types";

const envVarSchema = z.object({
  key: z
    .string()
    .min(1, "Key is required")
    .regex(/^[A-Z_][A-Z0-9_]*$/, "Key must be uppercase with underscores (e.g., DATABASE_URL)"),
  value: z.string().min(1, "Value is required"),
});

type EnvVarFormValues = z.infer<typeof envVarSchema>;

type EnvVarDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
  editingVar?: EnvironmentVariable | null;
};

export function EnvVarDialog({
  open,
  onOpenChange,
  projectId,
  editingVar,
}: EnvVarDialogProps) {
  const isEditing = !!editingVar;
  const createMutation = useCreateEnvVar({ projectId });
  const updateMutation = useUpdateEnvVar({ projectId });

  const form = useForm<EnvVarFormValues>({
    resolver: zodResolver(envVarSchema),
    defaultValues: {
      key: "",
      value: "",
    },
  });

  // Reset form when dialog opens/closes or editing changes
  useEffect(() => {
    if (open && editingVar) {
      form.reset({
        key: editingVar.key,
        value: editingVar.value,
      });
    } else if (!open) {
      form.reset({
        key: "",
        value: "",
      });
    }
  }, [open, editingVar, form]);

  async function onSubmit(values: EnvVarFormValues) {
    if (isEditing && editingVar) {
      await updateMutation.mutateAsync({
        id: editingVar.id,
        input: values,
      });
    } else {
      await createMutation.mutateAsync(values);
    }
    onOpenChange(false);
    form.reset();
  }

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Environment Variable" : "Add Environment Variable"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the environment variable key and value."
              : "Add a new environment variable for your project."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="key"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Key</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="DATABASE_URL"
                      {...field}
                      className="font-mono"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Value</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter value"
                      {...field}
                      className="font-mono"
                      type="text"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isEditing ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

