"use client";

import { PhoneInput } from "@components/phone-number-input";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "@components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateProfile } from "@profile/_hooks";
import queryKeys from "@services/query-keys";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { isValidPhoneNumber } from "react-phone-number-input";
import { toast } from "sonner";
import { z } from "zod";
import { useGetOnboardingStatus } from "../_hooks";

const schema = z.object({
  first_name: z.string().min(1, { message: "First name is required" }),
  last_name: z.string().min(1, { message: "Last name is required" }),
  phone_number: z
    .string()
    .refine(isValidPhoneNumber, { message: "Invalid phone number" }),
});

type FormData = z.infer<typeof schema>;

const OnboardingUpdateInformation = () => {
  const { mutateAsync: updateProfile, isPending } = useUpdateProfile();
  const queryClient = useQueryClient();
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      first_name: "",
      last_name: "",
      phone_number: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    await updateProfile({ data });
    toast.success("Information updated successfully");
    queryClient.invalidateQueries({ queryKey: [queryKeys.onboarding.status] });
  };

  const fields = [
    {
      name: "first_name",
      label: "First Name",
    },
    {
      name: "last_name",
      label: "Last Name",
    },
    {
      name: "phone_number",
      label: "Phone Number",
    },
  ];
  return (
    <>
      <DialogHeader>
        <DialogTitle>Update Information</DialogTitle>
        <DialogDescription>
          Update your information to continue.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          {fields.map((item) => (
            <FormField
              control={form.control}
              name={item.name as keyof FormData}
              key={item.name}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>{item.label}</FormLabel>
                  <FormControl>
                    {item.name === "phone_number" ? (
                      <PhoneInput
                        placeholder={`Enter your ${item.label}`}
                        {...field}
                      />
                    ) : (
                      <Input
                        placeholder={`Enter your ${item.label}`}
                        {...field}
                      />
                    )}
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Updating..." : "Update Information"}
          </Button>
        </form>
      </Form>
    </>
  );
};

export const OnboardingUpdateInformationDialog = () => {
  const { data: onboardingStatus, isPending } = useGetOnboardingStatus();
  const isProfileUpdated =
    onboardingStatus?.result?.onboarding_steps?.is_profile_completed;
  if (isProfileUpdated || isPending) return null;
  return (
    <Dialog open={!isProfileUpdated} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[525px]">
        <OnboardingUpdateInformation />
      </DialogContent>
    </Dialog>
  );
};
