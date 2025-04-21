"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  CardFooter,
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
} from "@/components/ui";
import { Profile, UpdateProfileData } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import useUpdateProfile from "../hooks/useUpdateProfile";
import { toast } from "sonner";
import { Camera, X } from "lucide-react";

const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const profileFormSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  bio: z.string().optional(),
  street_address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postal_code: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

type ProfileEditDialogProps = {
  profile: Profile | undefined;
  isLoading: boolean;
  trigger?: React.ReactNode;
};

export function ProfileEditDialog({
  profile,
  isLoading,
  trigger,
}: ProfileEditDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateProfile = useUpdateProfile();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
      bio: profile?.bio || "",
      street_address: profile?.street_address || "",
      city: profile?.city || "",
      state: profile?.state || "",
      postal_code: profile?.postal_code || "",
    },
  });

  // Reset form when profile changes
  useEffect(() => {
    if (profile) {
      reset({
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        bio: profile.bio || "",
        street_address: profile.street_address || "",
        city: profile.city || "",
        state: profile.state || "",
        postal_code: profile.postal_code || "",
      });

      // Reset avatar preview
      setAvatarPreview(profile.avatar);
      setAvatarFile(null);
    }
  }, [profile, reset]);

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
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            Edit Profile
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className=" max-w-[90%]  max-h-[80vh] md:max-w-3xl md:max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your personal information and preferences
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
          {/* Avatar Upload Section */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Avatar className="h-24 w-24 rounded-xl">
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

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label
                htmlFor="first_name"
                className={errors.first_name ? "text-destructive" : ""}
              >
                First Name
              </Label>
              <Input
                id="first_name"
                placeholder="John"
                className={errors.first_name ? "border-destructive" : ""}
                {...register("first_name")}
              />
              {errors.first_name && (
                <p className="text-sm text-destructive">
                  {errors.first_name.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label
                htmlFor="last_name"
                className={errors.last_name ? "text-destructive" : ""}
              >
                Last Name
              </Label>
              <Input
                id="last_name"
                placeholder="Doe"
                className={errors.last_name ? "border-destructive" : ""}
                {...register("last_name")}
              />
              {errors.last_name && (
                <p className="text-sm text-destructive">
                  {errors.last_name.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              placeholder="Tell us a bit about yourself"
              className="resize-none"
              {...register("bio")}
            />
            <p className="text-sm text-muted-foreground">
              A brief description about yourself or your work
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Address Information</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="street_address">Street Address</Label>
                <Input
                  id="street_address"
                  placeholder="123 Main St"
                  {...register("street_address")}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="San Francisco"
                  {...register("city")}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  placeholder="California"
                  {...register("state")}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="postal_code">Postal Code</Label>
                <Input
                  id="postal_code"
                  placeholder="94105"
                  {...register("postal_code")}
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button
              variant="outline"
              type="button"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={updateProfile.isPending || isLoading}
            >
              {updateProfile.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
