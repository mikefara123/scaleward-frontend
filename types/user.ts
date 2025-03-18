type UserType = "client" | "supporter" | "developer" | "project_manager";

type User = {
  id: number;
  uuid: string;
  is_superuser: boolean;
  first_name: string;
  last_name: string;
  username: string;
  user_type: UserType[];
  user_stack: string;
  email: string;
};

export type { User, UserType };
