"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { GalleryVerticalEnd } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button, Input, Label } from "@components/ui";
import { routes } from "@constants/routes";
import { phoneNumberSchema } from "@lib/validation";
import { useGetProfile } from "@profile/_hooks";
import { Profile } from "@profile/_types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { useUpdateInformation } from "../_hooks";

const updateInformationSchema = z.object({
  first_name: z.string().min(1, { message: "First name is required" }),
  last_name: z.string().min(1, { message: "Last name is required" }),
  phone_number: phoneNumberSchema,
});

type UpdateInformationFormData = z.infer<typeof updateInformationSchema>;

export function UpdateInformationForm() {
  const { data: profileData } = useGetProfile();
  const { mutateAsync: updateInformation, isPending } = useUpdateInformation();
  const router = useRouter();

  // Initialize react-hook-form with zod validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateInformationFormData>({
    resolver: zodResolver(updateInformationSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      phone_number: "",
    },
  });

  useEffect(() => {
    reset({
      first_name: profileData?.result?.first_name || "",
      last_name: profileData?.result?.last_name || "",
      phone_number: profileData?.result?.phone_number || "",
    });
  }, [profileData]);

  // Handle form submission
  const onSubmit = async (data: UpdateInformationFormData) => {
    // remove values that are not changed from data
    const dataToUpdate = Object.fromEntries(
      Object.entries(data).filter(
        ([key, value]) => value !== profileData?.result?.[key as keyof Profile]
      )
    );
    const response = await updateInformation(
      dataToUpdate as UpdateInformationFormData
    );
    if (
      response?.status === 200 ||
      response?.status === 201 ||
      response?.status === 202
    ) {
      // add otp to url if it exists
      toast.success("Information updated successfully");
      router.push(routes.dashboard);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-col items-center gap-2 font-medium">
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
              <span className="sr-only">EZPZ Inc.</span>
            </div>
            <h1 className="text-xl font-bold">Update your information.</h1>
          </div>
          <div className="flex flex-col gap-6">
            <div className="grid gap-3">
              <Label
                htmlFor="first_name"
                className={errors.first_name ? "text-destructive" : ""}
              >
                First Name
              </Label>
              <Input
                id="first_name"
                type="text"
                placeholder="Enter your first name"
                className={errors.first_name ? "border-destructive" : ""}
                disabled={isPending}
                {...register("first_name")}
              />
              {errors.first_name && (
                <p className="text-sm text-destructive">
                  {errors.first_name.message}
                </p>
              )}
            </div>
            <div className="grid gap-3">
              <Label
                htmlFor="last_name"
                className={errors.last_name ? "text-destructive" : ""}
              >
                Last Name
              </Label>
              <Input
                id="last_name"
                type="text"
                placeholder="Enter your last name"
                className={errors.last_name ? "border-destructive" : ""}
                disabled={isPending}
                {...register("last_name")}
              />
              {errors.last_name && (
                <p className="text-sm text-destructive">
                  {errors.last_name.message}
                </p>
              )}
            </div>
            <div className="grid gap-3">
              <Label
                htmlFor="phone_number"
                className={errors.phone_number ? "text-destructive" : ""}
              >
                Phone Number
              </Label>
              <Input
                id="phone_number"
                type="text"
                placeholder="Enter your phone number"
                className={errors.phone_number ? "border-destructive" : ""}
                disabled={isPending}
                {...register("phone_number")}
              />
              {errors.phone_number && (
                <p className="text-sm text-destructive">
                  {errors.phone_number.message}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
