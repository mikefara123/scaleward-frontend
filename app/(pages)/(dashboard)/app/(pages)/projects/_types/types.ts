import { PermissionKeys } from "@lib/permissions";
import { User, UserType } from "@types";

export type ProjectStatus =
  | "active"
  | "paused"
  | "onboarding"
  | "created"
  | "pause_request";

export type Project = {
  id: number;
  uuid: string;
  name: string;
  user: User;
  software_introduction: string;
  goals: string;
  status: ProjectStatus;
  created_at: string;
  updated_at: string;
};

export type AssignedUserRole = {
  id: number;
  user: User;
  user_role: {
    id: number;
    name: UserType;
    permissions: PermissionKeys[];
  };
};

export type AssignedUserForm = {
  user: string;
  user_role: string;
  project?: string;
}

export type CreateProjectFormData = {
  name: string;
  software_introduction: string;
  goals?: string;
  status?: ProjectStatus;
};
