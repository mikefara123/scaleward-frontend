"use client";

import { PhoneInput } from "@components/phone-number-input";
import {
  Button,
  Checkbox,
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
import { useState } from "react";
import { useForm } from "react-hook-form";
import { isValidPhoneNumber } from "react-phone-number-input";
import { toast } from "sonner";
import { z } from "zod";
import { useGetOnboardingStatus } from "../_hooks";
import { PrivacyAndPolicyDialog } from "./privacy-and-policy-dialog";
import { TermsAndConditionsDialog } from "./terms-and-conditions-dialog";

const schema = z.object({
  first_name: z.string().min(1, { message: "First name is required" }),
  last_name: z.string().min(1, { message: "Last name is required" }),
  phone_number: z
    .string()
    .refine(isValidPhoneNumber, { message: "Invalid phone number" }),
  accepted_terms_and_conditions: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and privacy policy",
  }),
});

type FormData = z.infer<typeof schema>;

const OnboardingUpdateInformation = () => {
  const { mutateAsync: updateProfile, isPending } = useUpdateProfile();
  const queryClient = useQueryClient();
  const [isTermsDialogOpen, setIsTermsDialogOpen] = useState(false);
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      first_name: "",
      last_name: "",
      phone_number: "",
      accepted_terms_and_conditions: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    await updateProfile({ data });
    toast.success("Information updated successfully");
    queryClient.invalidateQueries({ queryKey: [queryKeys.onboarding.status] });
  };

  const fields = [
    {
      name: "first_name" as const,
      label: "First Name",
    },
    {
      name: "last_name" as const,
      label: "Last Name",
    },
    {
      name: "phone_number" as const,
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
              name={item.name}
              key={item.name}
              render={({ field }) => {
                const stringField = field as typeof field & { value: string };
                return (
                  <FormItem className="flex-1">
                    <FormLabel>{item.label}</FormLabel>
                    <FormControl>
                      {item.name === "phone_number" ? (
                        <PhoneInput
                          placeholder={`Enter your ${item.label}`}
                          defaultCountry="US"
                          {...stringField}
                        />
                      ) : (
                        <Input
                          placeholder={`Enter your ${item.label}`}
                          {...stringField}
                        />
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          ))}

          <FormField
            control={form.control}
            name="accepted_terms_and_conditions"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm">
                    I accept the <TermsAndConditionsDialog /> and{" "}
                    <PrivacyAndPolicyDialog />
                  </FormLabel>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={isPending || !form.watch("accepted_terms_and_conditions")}
          >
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
