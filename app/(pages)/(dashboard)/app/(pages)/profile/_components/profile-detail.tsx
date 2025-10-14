"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@components/ui";
import { useIsMobile } from "@hooks/use-mobile";
import { Building2, Edit, Mail, Phone, User } from "lucide-react";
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
    <div className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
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

  const firstName = profile.first_name.trim() || "Not specified";
  const lastName = profile.last_name.trim() || "Not specified";
  const email = profile.email || "Not specified";
  const phone = profile.phone_number
    ? formatPhoneNumberIntl(profile.phone_number)
    : "Not specified";
  const company = (profile as any).company_name?.trim() || "Not specified";

  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-6">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldItem
            label="First Name"
            value={firstName}
            icon={<User className="h-5 w-5" />}
          />
          <FieldItem
            label="Last Name"
            value={lastName}
            icon={<User className="h-5 w-5" />}
          />
          <FieldItem
            label="Email Address"
            value={email}
            icon={<Mail className="h-5 w-5" />}
          />
          <FieldItem
            label="Phone Number"
            value={phone}
            icon={<Phone className="h-5 w-5" />}
          />
          <FieldItem
            label="Company Name"
            value={company}
            icon={<Building2 className="h-5 w-5" />}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array(5)
            .fill(null)
            .map((_, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-lg border"
              >
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-40" />
                </div>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
