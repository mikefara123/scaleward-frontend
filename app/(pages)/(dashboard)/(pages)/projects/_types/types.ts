import { PermissionKeys } from "@lib/permissions";
import { User } from "@types";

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
    name: string;
    permissions: PermissionKeys[];
  };
};

export type CreateProjectFormData = {
  name: string;
  software_introduction: string;
  goals?: string;
  status?: ProjectStatus;
};
