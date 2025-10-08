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
  Textarea,
} from "@components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@lib/utils";
import { PaperclipIcon, PlusIcon, XIcon } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useCreateTicket } from "../_hooks";
import { CreateTicket } from "../_types";

// Define the validation schema with Zod
const ticketFormSchema = z.object({
  subject: z
    .string()
    .min(1, { error: "Subject must be at least one character" })
    .max(255, { error: "Subject must be less than 255 characters" }),
  content: z
    .string()
    .min(1, { error: "Content is required" })
    .max(5000, { error: "Content must be less than 5000 characters" }),
});

// Type for the form values
type TicketFormValues = z.infer<typeof ticketFormSchema>;

export function CreateTicketDialog({
  onTicketCreated,
}: {
  onTicketCreated?: (uuid: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [attachment, setAttachment] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate: createTicket, isPending } = useCreateTicket();

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketFormSchema),
    defaultValues: {
      subject: "",
      content: "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setAttachment(file);
  };

  const removeAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = (data: TicketFormValues) => {
    const ticketData: CreateTicket = {
      subject: data.subject,
      content: data.content,
      attachment,
    };

    createTicket(ticketData, {
      onSuccess: (data) => {
        // Reset form and close dialog
        reset();
        setAttachment(null);
        setOpen(false);

        // notify parent about the new ticket
        if (onTicketCreated) {
          onTicketCreated(data.result.ticket.uuid);
        }
      },
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        if (!open) {
          reset();
          setAttachment(null);
        }
        setOpen(open);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="default" size="sm" className="h-8">
          <PlusIcon className="mr-2 h-4 w-4" />
          New Ticket
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create New Ticket</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new ticket.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="subject" className="text-right">
                Subject
              </Label>
              <div className="col-span-3">
                <Input
                  id="subject"
                  {...register("subject")}
                  className={cn(errors.subject && "border-red-500")}
                />
                {errors.subject && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="content" className="text-right pt-2">
                Content
              </Label>
              <div className="col-span-3">
                <Textarea
                  id="content"
                  {...register("content")}
                  className={cn(errors.content && "border-red-500")}
                  rows={5}
                />
                {errors.content && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.content.message}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="attachment" className="text-right">
                Attachment
              </Label>
              <div className="col-span-3">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full"
                    >
                      <PaperclipIcon className="mr-2 h-4 w-4" />
                      {attachment ? "Change File" : "Attach File"}
                    </Button>
                    <Input
                      id="attachment"
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>
                  {attachment && (
                    <div className="flex items-center justify-between bg-muted p-2 rounded-md">
                      <span className="text-sm truncate max-w-[300px]">
                        {attachment.name}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={removeAttachment}
                        className="h-6 w-6 p-0"
                      >
                        <XIcon className="h-4 w-4" />
                        <span className="sr-only">Remove</span>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create Ticket"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
