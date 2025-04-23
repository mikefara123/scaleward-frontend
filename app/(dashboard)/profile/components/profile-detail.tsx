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
} from "@/components/ui";
import { Edit, MapPin, Mail, User, Briefcase, FileText } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { ProfileEditDialog } from "@/dashboard/profile/components/profile-edit-dialog";
import useGetProfile from "@/dashboard/profile/hooks/useGetProfile";
import { profileUserTypes } from "@/dashboard/profile/constants";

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

  const username = profile.username.trim() || "Not specified";
  const bio = profile.bio.trim() || "Not specified";
  const techStack = profile.user_stack.trim() || "Not specified";
  const userTypes = profile.is_superuser
    ? ["Administrator"]
    : profile.user_type?.map((type) => profileUserTypes[type]) || [
        "Not specified",
      ];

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
          profile={profile}
          isLoading={isLoading}
          trigger={
            isMobile && (
              <Button variant="ghost" size="sm" className="gap-2">
                <Edit className="fill-muted-foreground stroke-white" />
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

              <div className="flex flex-wrap gap-2 mt-3">
                {userTypes.map((type, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column with detailed information */}
          <div className="md:w-2/3 mt-6 md:mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-4 w-4" />
                    <h3 className="font-medium">Username</h3>
                  </div>
                  <p className="pl-6">{username}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <h3 className="font-medium">Email</h3>
                  </div>
                  <p className="pl-6">{profile.email}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="h-4 w-4" />
                    <h3 className="font-medium">Tech Stack</h3>
                  </div>
                  <p className="pl-6">{techStack}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <h3 className="font-medium">Address</h3>
                  </div>
                  <p className="pl-6 whitespace-pre-line">{fullAddress}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    <h3 className="font-medium">Bio</h3>
                  </div>
                  <p className="pl-6 text-sm">{bio}</p>
                </div>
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
