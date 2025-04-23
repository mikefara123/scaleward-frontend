"use client";
import useGetProfile from "@/dashboard/profile/hooks/useGetProfile";
import useGetAssignedUserRole from "@/dashboard/projects/hooks/useGetAssignedUserRole";
import { useProjectStore } from "@/store/useProjectStore";
import { PermissionKeys, PERMISSIONS } from "./permissions";

export const usePermissions = () => {
  const { activeProject } = useProjectStore();
  const { data: profileData, isPending: isProfileDataLoading } =
    useGetProfile();

  const isSuperUser = profileData?.result?.is_superuser;
  const isClient = profileData?.result?.user_type?.includes("client");
  const isProjectManager =
    profileData?.result?.user_type?.includes("project_manager");

  const skip =
    isProfileDataLoading || isSuperUser || isClient || !activeProject?.uuid;
  const { data, isLoading, isError } = useGetAssignedUserRole(
    skip ? "" : activeProject?.uuid
  );

  const hasPermission = (permissions: PermissionKeys[]) => {
    if (isSuperUser) return true;
    if (isClient) {
      return permissions.some((permission) =>
        profileData?.result?.groups[0].permissions.includes(permission)
      );
    }
    if (!activeProject?.uuid) return false;
    if (isError) return false;
    if (isLoading) return false;
    if (!data) return false;
    return permissions.some((permission) =>
      data.result?.user_role.permissions.includes(permission)
    );
  };

  return {
    hasPermission,
    isClient,
    isSuperUser,
    isProjectManager,
    PERMISSIONS,
  };
};
