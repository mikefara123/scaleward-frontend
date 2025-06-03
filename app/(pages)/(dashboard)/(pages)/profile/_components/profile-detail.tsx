"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@components/ui";
import { useIsMobile } from "@hooks/use-mobile";
import { Edit, FileText, Mail, MapPin, Phone } from "lucide-react";
import { formatPhoneNumberIntl } from "react-phone-number-input";
import { useGetProfile } from "../_hooks";
import { ProfileEditDialog } from "./profile-edit-dialog";

const FieldItem = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <h3 className="font-medium">{label}</h3>
      </div>
      <p className="pl-6 text-sm">{value}</p>
    </div>
  );
};
export function ProfileDetail() {
  const { data: profileData, isLoading } = useGetProfile();
  const profile = profileData?.result;

  const isMobile = useIsMobile();
  if (isLoading || !profile) {
    return <ProfileDetailSkeleton />;
  }

  const fullName =
    profile.first_name.trim() || profile.last_name.trim()
      ? `${profile.first_name} ${profile.last_name}`
      : "Not specified";

  const fullAddress =
    profile.street_address.trim() ||
    profile.city.trim() ||
    profile.state.trim() ||
    profile.postal_code.trim()
      ? `${profile.street_address} ${profile.city}${
          profile.city && profile.state ? ", " : ""
        }${profile.state} ${profile.postal_code}`
      : "Not specified";

  const bio = profile.bio.trim() || "Not specified";
  const initials = `${profile.first_name.charAt(0)}${profile.last_name.charAt(
    0
  )}`.toUpperCase();

  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-2xl font-bold">
            Personal Information
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Your personal and contact details
          </CardDescription>
        </div>
        <ProfileEditDialog
          trigger={
            isMobile && (
              <Button variant="ghost" size="sm">
                <Edit />
              </Button>
            )
          }
        />
      </CardHeader>

      <CardContent>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left column with avatar and basic info */}
          <div className="md:w-1/3 space-y-6">
            <div className="flex flex-col items-center md:items-start">
              <Avatar className="h-32 w-32 rounded-xl shadow-md mb-4">
                {profile.avatar ? (
                  <AvatarImage
                    src={profile.avatar}
                    alt={`${profile.first_name} ${profile.last_name}`}
                  />
                ) : (
                  <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                    {initials}
                  </AvatarFallback>
                )}
              </Avatar>

              <h2 className="text-xl font-semibold capitalize">{fullName}</h2>
              <p className="text-muted-foreground">{profile.email}</p>
            </div>
          </div>

          {/* Right column with detailed information */}
          <div className="md:w-2/3 mt-6 md:mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <FieldItem
                  label="Email"
                  value={profile.email}
                  icon={<Mail className="h-4 w-4" />}
                />
                <FieldItem
                  label="Phone"
                  value={formatPhoneNumberIntl(profile.phone_number)}
                  icon={<Phone className="h-4 w-4" />}
                />
              </div>

              <div className="space-y-6">
                <FieldItem
                  label="Address"
                  value={fullAddress}
                  icon={<MapPin className="h-4 w-4" />}
                />
                <FieldItem
                  label="Bio"
                  value={bio}
                  icon={<FileText className="h-4 w-4" />}
                />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProfileDetailSkeleton() {
  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-2">
        <div className="space-y-2">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w64" />
        </div>
        <Skeleton className="h-9 w28" />
      </CardHeader>

      <CardContent>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left column with avatar and basic info */}
          <div className="md:w-1/3 space-y-6">
            <div className="flex flex-col items-center md:items-start space-y-4">
              <Skeleton className="h-32 w-32" />
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-6 w-24" />
            </div>
          </div>

          {/* Right column with detailed information */}
          <div className="md:w-2/3 mt-6 md:mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                {Array(3)
                  .fill(null)
                  .map((_, i) => (
                    <div key={`left-${i}`} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4" />
                        <Skeleton className="h-4 w-24" />
                      </div>
                      <Skeleton className="h-5 w-40" />
                    </div>
                  ))}
              </div>

              <div className="space-y-6">
                {Array(2)
                  .fill(null)
                  .map((_, i) => (
                    <div key={`right-${i}`} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4" />
                        <Skeleton className="h-4 w-24" />
                      </div>
                      <Skeleton className="h-5 w-40" />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
