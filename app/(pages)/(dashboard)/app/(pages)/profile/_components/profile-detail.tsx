"use client";

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Skeleton,
} from "@components/ui";
import { useIsMobile } from "@hooks/use-mobile";
import { Edit, Mail, Phone, User } from "lucide-react";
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
    <div className="space-y-2 flex-1">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-muted-foreground mb-1">
          {label}
        </p>
        <p className="text-base font-medium break-words">{value}</p>
      </div>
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

  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row items-center justify-end pb-2">
        <ProfileEditDialog
          trigger={
            isMobile ? (
              <Button variant="ghost" size="sm">
                <Edit className="h-4 w-4" />
              </Button>
            ) : (
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )
          }
        />
      </CardHeader>

      <CardContent>
        <div className="flex flex-col md:flex-row gap-8">
          <FieldItem
            label="Name"
            value={fullName}
            icon={<User className="h-4 w-4" />}
          />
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
      </CardContent>
    </Card>
  );
}

function ProfileDetailSkeleton() {
  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-6">
        <div className="space-y-2">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-9 w-28" />
      </CardHeader>

      <CardContent>
        <div className="flex flex-col md:flex-row gap-8">
          {Array(3)
            .fill(null)
            .map((_, i) => (
              <div key={`field-${i}`} className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-5 w-full" />
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
