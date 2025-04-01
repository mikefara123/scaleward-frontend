//Task Permissions
export const ADD_TASK = "add_task" as const;
export const CHANGE_TASK = "change_task" as const;
export const ADD_ASSIGNEE_TO_TASK = "add_assignee_to_task" as const;
export const TASK_CHAT_ACCESS = "task_chat_access" as const;

//Sub Task Permissions
export const ADD_SUB_TASK = "add_sub_task" as const;
export const CHANGE_SUB_TASK = "change_sub_task" as const;
export const ADD_ASSIGNEE_TO_SUB_TASK = "add_assignee_to_sub_task" as const;

//Project Permissions
export const ADD_PROJECT = "add_project" as const;
export const ADD_ASSIGNEE_TO_PROJECT = "add_assignee_to_project" as const;
export const PROJECT_CHAT_ACCESS = "project_chat_access" as const;

export type PermissionKeys =
  | typeof ADD_TASK
  | typeof CHANGE_TASK
  | typeof ADD_ASSIGNEE_TO_TASK
  | typeof TASK_CHAT_ACCESS
  | typeof ADD_SUB_TASK
  | typeof CHANGE_SUB_TASK
  | typeof ADD_ASSIGNEE_TO_SUB_TASK
  | typeof ADD_PROJECT
  | typeof ADD_ASSIGNEE_TO_PROJECT
  | typeof PROJECT_CHAT_ACCESS;

export const PERMISSIONS = {
  ADD_TASK,
  CHANGE_TASK,
  ADD_ASSIGNEE_TO_TASK,
  TASK_CHAT_ACCESS,
  ADD_SUB_TASK,
  CHANGE_SUB_TASK,
  ADD_ASSIGNEE_TO_SUB_TASK,
  ADD_PROJECT,
  ADD_ASSIGNEE_TO_PROJECT,
  PROJECT_CHAT_ACCESS,
};
