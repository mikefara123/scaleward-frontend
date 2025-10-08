import { useQuery } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response } from "@types";
import { Request } from "@requests/_types";

export const getRequest = async ({
  uuid,
  project__uuid,
}: {
  uuid: string;
  project__uuid: string;
}) => {
  const response = await axios.get<Response<Request>>(
    endpoints.requests.get(uuid),
    {
      params: {
        project__uuid,
      },
    }
  );

  return response.data;
};

export const useGetRequest = ({
  uuid,
  project__uuid,
}: {
  uuid: string;
  project__uuid: string;
}) => {
  return useQuery({
    queryKey: [queryKeys.requests.detail, uuid],
    queryFn: () => getRequest({ uuid, project__uuid }),
    enabled: !!uuid && !!project__uuid,
  });
};
