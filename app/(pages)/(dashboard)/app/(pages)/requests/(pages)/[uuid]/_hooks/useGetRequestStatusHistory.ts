import { useQuery } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import { Response } from "@types";
import { RequestStatusHistory } from "../_types";

export const getRequestStatusHistory = async ({
  requestUuid,
  projectUuid,
}: {
  requestUuid: string;
  projectUuid: string;
}) => {
  // Using params to filter by request uuid
  const response = await axios.get<Response<RequestStatusHistory[]>>(
    endpoints.requestStatusHistory.list,
    {
      params: {
        request_uuid: requestUuid,
        project__uuid: projectUuid,
      },
    }
  );

  return response.data;
};

export const useGetRequestStatusHistory = ({
  requestUuid,
  projectUuid,
}: {
  requestUuid: string;
  projectUuid: string;
}) => {
  return useQuery({
    queryKey: [queryKeys.requests.detail, requestUuid, "status-history"],
    queryFn: () => getRequestStatusHistory({ requestUuid, projectUuid }),
    enabled: !!requestUuid && !!projectUuid,
  });
};
