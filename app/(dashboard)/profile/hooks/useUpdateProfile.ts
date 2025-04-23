"use client";

import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import queryKeys from "@/services/query-keys";
import { Response } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { Profile, UpdateProfileData } from "../types";
import { getQueryClient } from "@/app/_services/get-query-client";

// Define a type for the updateProfile function parameters
export type UpdateProfileParams = {
  data: UpdateProfileData | FormData;
  options?: {
    formData?: boolean;
  };
};

export const updateProfile = async ({
  data,
  options = {},
}: UpdateProfileParams) => {
  const { formData = false } = options;

  const config = formData
    ? {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    : {};

  const response = await axios.patch<Response<Profile>>(
    endpoints.accounts.profile.profile,
    data,
    config
  );

  return response.data;
};

const useUpdateProfile = () => {
  const queryClient = getQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.profile] });
    },
  });
};

export default useUpdateProfile;
