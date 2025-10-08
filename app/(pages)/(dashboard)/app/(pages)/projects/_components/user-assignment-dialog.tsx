"use client";

import { cn } from "@/app/_lib/utils";
import { UserType } from "@/app/_types";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Loader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Typography,
} from "@components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { PERMISSIONS, usePermissions } from "@lib/permissions";
import { useGetProfile } from "@profile/_hooks/useGetProfile";
import { useProjectStore } from "@store/useProjectStore";
import { Trash, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  useAssignUserToProject,
  useDeleteAssignedUser,
  useGetProjectAssignedUsers,
  useGetProjectRoles,
  useGetStaffs,
  type StaffParams,
} from "../_hooks";
import { AssignedUserForm, AssignedUserRole } from "../_types";

const schema = z.object({
  user: z.string().min(1, { error: "" }),
  user_role: z.string().min(1, { error: "" }),
});

const UserAssignment = ({
  assignedUsers,
  isLoadingAssignedUsers,
}: {
  assignedUsers: AssignedUserRole[];
  isLoadingAssignedUsers: boolean;
}) => {
  const { data: profileData } = useGetProfile();
  const [staffParams, setStaffParams] = useState<StaffParams>({});
  const [deletedUser, setDeletedUser] = useState<number | null>(null);
  const { activeProject } = useProjectStore();
  const { data: projectRoles } = useGetProjectRoles();
  const { data: staffs } = useGetStaffs(staffParams);
  const { mutate: deleteAssignDeveloper, isPending: deleteAssignIsLoading } =
    useDeleteAssignedUser();

  const { mutate: assignUserToProject, isPending: isAssigningUser } =
    useAssignUserToProject();

  const form = useForm<AssignedUserForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      user: "",
      user_role: "",
    },
  });

  const userRoleValue = form.watch("user_role");

  useEffect(() => {
    if (userRoleValue) {
      setStaffParams({
        user_type: [userRoleValue as UserType],
      });
    }
  }, [userRoleValue]);

  const onSubmit = (data: AssignedUserForm) => {
    const user_role = projectRoles?.result?.find(
      (role) => role.name === data.user_role
    )?.id;
    const user = staffs?.result?.results?.find(
      (staff) => staff.id === Number(data.user)
    )?.id;
    if (!user_role || !user || !activeProject?.id) return;
    assignUserToProject(
      {
        user: user,
        user_role: user_role,
        project: activeProject?.id,
        project__uuid: activeProject?.uuid,
      },
      {
        onSuccess: () => {
          //   setOpen(false);
          toast.success("User assigned to project successfully");
          form.reset();
        },
        onError: (error: any) => {
          toast.error(
            error.response?.data?.result?.detail ||
              "Failed to assign user to project"
          );
        },
      }
    );
  };

  const projectRoleSeparator = (title: UserType) => {
    if (!title) return;
    return title
      ?.split("_")
      .map((x) => x.charAt(0).toUpperCase() + x.slice(1))
      .join(" ");
  };

  const projectRoleOptions = projectRoles?.result?.map((role) => ({
    label: projectRoleSeparator(role.name),
    value: role.name,
  }));

  const filteredStaffs = staffs?.result?.results?.filter(
    (staff) => staff.first_name || staff.last_name
  );
  return (
    <>
      <DialogHeader className="space-y-2">
        <DialogTitle className="text-left text-lg sm:text-xl">
          Assign User to{" "}
          <span className="font-bold text-primary break-words">
            {activeProject?.name}
          </span>
        </DialogTitle>
        <DialogDescription className="text-left text-sm sm:text-base">
          Assign a user to the project to start working on it.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-2 space-y-2 sm:space-y-0"
        >
          <FormField
            control={form.control}
            name="user_role"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>User Role</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a user role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {projectRoleOptions?.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="user"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>User</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  disabled={!userRoleValue}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a user" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {filteredStaffs?.map((staff) => (
                      <SelectItem
                        disabled={assignedUsers?.some(
                          (user) => user.user.id === staff.id
                        )}
                        key={staff.id}
                        value={String(staff.id)}
                      >
                        {staff.first_name} {staff.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={isAssigningUser}
            className="w-full sm:w-auto"
          >
            {isAssigningUser ? "Assigning..." : "Assign User"}
          </Button>
        </form>
      </Form>
      {isLoadingAssignedUsers ? (
        <div className="mt-4 flex justify-center">
          <Loader variant="circular" />
        </div>
      ) : (
        assignedUsers &&
        assignedUsers?.length > 0 && (
          <div className="flex flex-col mt-4 space-y-3">
            <Typography variant="body_m_bold">Assigned Users:</Typography>
            <div className="space-y-2">
              {assignedUsers?.map((user, index) => (
                <div
                  key={user.id}
                  className="border-b border-border pb-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 sm:justify-between"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Typography variant="body_m_regular">
                        {index + 1}.
                      </Typography>
                      <Typography
                        variant="body_m_regular"
                        className="truncate max-w-[200px] sm:max-w-none"
                      >
                        {user.user.email}
                      </Typography>
                    </div>
                    <Badge variant="secondary" className="w-fit">
                      {projectRoleSeparator(user?.user_role?.name)}
                    </Badge>
                  </div>
                  <div className="flex justify-end sm:justify-center flex-shrink-0">
                    {profileData?.result?.id !== user?.user?.id ? (
                      <Button
                        variant="ghost"
                        className="p-1 h-8 w-8"
                        size="icon"
                        disabled={
                          deleteAssignIsLoading && deletedUser === user.id
                        }
                        onClick={() => {
                          setDeletedUser(user.id);
                          deleteAssignDeveloper({
                            id: user.id,
                          });
                        }}
                      >
                        {deleteAssignIsLoading && deletedUser === user.id ? (
                          <Loader variant="dots" size="sm" />
                        ) : (
                          <Trash className="size-4" />
                        )}
                      </Button>
                    ) : (
                      <Badge variant="outline">You</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      )}
    </>
  );
};

export const UserAssignmentDialog = () => {
  const { hasPermission } = usePermissions();
  const { data: assignedUsers, isPending: isLoadingAssignedUsers } =
    useGetProjectAssignedUsers();
  const addAssigneeToProjectPermission = hasPermission([
    PERMISSIONS.ADD_ASSIGNEE_TO_PROJECT,
  ]);

  if (!addAssigneeToProjectPermission) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  className="relative"
                  variant="ghost"
                  data-testid="chat-trigger-button"
                  size="icon"
                >
                  <Badge
                    className={cn(
                      "size-4 absolute top-0 right-0 p-0 flex items-center justify-center"
                    )}
                  >
                    {assignedUsers?.result?.length}
                  </Badge>
                  <UserPlus />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Assign User to Project</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </DialogTrigger>
      <DialogContent className="w-[95vw] max-w-[525px] max-h-[90vh] overflow-y-auto">
        <UserAssignment
          assignedUsers={assignedUsers?.result || []}
          isLoadingAssignedUsers={isLoadingAssignedUsers}
        />
      </DialogContent>
    </Dialog>
  );
};
