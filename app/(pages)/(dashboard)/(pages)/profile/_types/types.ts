export type UserType = "client" | "supporter" | "developer" | "project_manager";

export type Profile = {
  id: number;
  uuid: string;
  is_superuser: boolean;
  first_name: string;
  last_name: string;
  phone_number: string;
  username: string;
  avatar: string | null;
  groups: {
    id: number;
    name: string;
    permissions: string[];
  }[];
  bio: string;
  street_address: string;
  city: string;
  state: string;
  postal_code: string;
  user_type: UserType[];
  user_stack: string;
  email: string;
  accepted_terms_and_conditions: boolean;
};

export type UpdateProfileData = Partial<
  Pick<
    Profile,
    | "first_name"
    | "last_name"
    | "bio"
    | "street_address"
    | "city"
    | "state"
    | "postal_code"
    | "avatar"
    | "accepted_terms_and_conditions"
  >
>;
