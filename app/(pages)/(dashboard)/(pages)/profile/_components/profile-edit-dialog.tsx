"use client";

import { PhoneInput } from "@/app/_components/phone-number-input";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Textarea,
} from "@components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { isValidPhoneNumber } from "react-phone-number-input";
import { toast } from "sonner";
import { z } from "zod";
import { useGetProfile, useUpdateProfile } from "../_hooks";

const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const profileFormSchema = z.object({
  first_name: z.string().min(1, { error: "First name is required" }),
  last_name: z.string().min(1, { error: "Last name is required" }),
  bio: z.string().optional(),
  street_address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postal_code: z.string().optional(),
  phone_number: z
    .string()
    .refine(isValidPhoneNumber, { error: "Invalid phone number" }),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

type ProfileEditDialogProps = {
  trigger?: React.ReactNode;
};

export function ProfileEditDialog({ trigger }: ProfileEditDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            Edit Profile
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-[95%] max-h-[90vh] md:max-w-2xl lg:max-w-3xl overflow-y-auto">
        <ProfileEditForm setIsOpen={setIsOpen} />
      </DialogContent>
    </Dialog>
  );
}

const ProfileEditForm = ({
  setIsOpen,
}: {
  setIsOpen: (isOpen: boolean) => void;
}) => {
  const { data: profileData, isLoading } = useGetProfile();
  const profile = profileData?.result;
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateProfile = useUpdateProfile();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
      bio: profile?.bio || "",
      street_address: profile?.street_address || "",
      city: profile?.city || "",
      state: profile?.state || "",
      postal_code: profile?.postal_code || "",
      phone_number: profile?.phone_number || "",
    },
  });

  // Reset form when profile changes
  useEffect(() => {
    if (profile) {
      form.reset({
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        bio: profile.bio || "",
        street_address: profile.street_address || "",
        city: profile.city || "",
        state: profile.state || "",
        postal_code: profile.postal_code || "",
        phone_number: profile.phone_number || "",
      });

      // Reset avatar preview
      setAvatarPreview(profile.avatar);
      setAvatarFile(null);
    }
  }, [profile, form]);

  // Clean up preview URL on unmount
  useEffect(() => {
    return () => {
      if (avatarPreview && !profile?.avatar?.includes(avatarPreview)) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview, profile?.avatar]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    // Validate file type
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error(
        "Invalid file type. Please upload a JPG, PNG, or WebP image."
      );
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      toast.error("File is too large. Maximum size is 5MB.");
      return;
    }

    setAvatarFile(file);

    // Create a preview URL
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);
  };

  const clearAvatar = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setAvatarFile(null);
    setAvatarPreview(profile?.avatar || null);
  };

  const onSubmit = async (data: ProfileFormValues) => {
    try {
      if (!avatarFile) {
        // Just update the regular form data with JSON
        await updateProfile.mutateAsync({ data });
        toast.success("Profile updated successfully");
        setIsOpen(false);
      } else {
        // Create FormData and append all fields including avatar
        const formData = new FormData();

        // Append all text fields
        Object.entries(data).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            formData.append(key, value);
          }
        });

        // Append avatar file
        formData.append("avatar", avatarFile);

        // Send with FormData
        await updateProfile.mutateAsync({
          data: formData,
          options: { formData: true },
        });
        toast.success("Profile updated successfully");
        setIsOpen(false);
      }
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  // Get initials for avatar fallback
  const getInitials = () => {
    if (!profile) return "U";
    return `${profile.first_name.charAt(0) || ""}${
      profile.last_name.charAt(0) || ""
    }`;
  };
  return (
    <>
      <DialogTitle>Edit Profile</DialogTitle>
      <DialogDescription>
        Update your personal information and preferences
      </DialogDescription>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 sm:space-y-6 py-2 sm:py-4"
        >
          {/* Avatar Upload Section */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="relative">
              <Avatar className="h-20 w-20 sm:h-24 sm:w-24 rounded-xl">
                {avatarPreview ? (
                  <AvatarImage src={avatarPreview} alt="Profile" />
                ) : (
                  <AvatarFallback className="h-24 w-24 rounded-xl">
                    {getInitials()}
                  </AvatarFallback>
                )}
              </Avatar>

              <div className="absolute -bottom-2 -right-2 flex space-x-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="h-4 w-4" />
                  <span className="sr-only">Upload avatar</span>
                </Button>

                {avatarFile && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={clearAvatar}
                  >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Clear avatar</span>
                  </Button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <FormField
              control={form.control}
              name="first_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="last_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="bio"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bio</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us a bit about yourself"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  A brief description about yourself or your work
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <FormField
                control={form.control}
                name="street_address"
                render={({ field }) => (
                  <FormItem className="col-span-1 sm:col-span-2">
                    <FormLabel>Street Address</FormLabel>
                    <FormControl>
                      <Input placeholder="123 Main St" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input placeholder="San Francisco" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <FormControl>
                      <Input placeholder="California" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone_number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <PhoneInput
                        placeholder="Enter your phone number"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="postal_code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Postal Code</FormLabel>
                    <FormControl>
                      <Input placeholder="94105" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2 pt-4">
            <Button
              variant="outline"
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={updateProfile.isPending || isLoading}
              className="w-full sm:w-auto"
            >
              {updateProfile.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  );
};
