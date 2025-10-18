import { Pagination, Priority, Status, Type } from "@types";

export type RequestComplexity = "small" | "medium" | "large" | "epic";

export type RequestAttachment = {
  id: number;
  uuid: string;
  file_id: string;
  file_name: string;
  file_type: string | null;
  file_size: number | null;
  file_url: string;
  created_at: string;
};

export type Request = {
  id: number;
  uuid: string;
  project: number;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  complexity: RequestComplexity;
  request_type: Type;
  estimation_lower_bound: number;
  estimation_upper_bound: number;
  attachments: RequestAttachment[];
  created_at: string;
  updated_at: string;
};

// Create request input
export type CreateRequestInput = {
  project__uuid: string;
  project: number;
  title: string;
  description?: string;
  priority?: Priority;
  attachments?: File[];
};

// Request filters
export type RequestFilters = Pagination & {
  project__uuid?: string;
  status?: string;
  priority?: string;
  ordering?: string;
  search?: string;
  request_type?: string;
};

// Request statistics
export type RequestStatistics = {
  draft: number;
  toDo: number;
  inReview: number;
  pending: number;
  inProgress: number;
  completed: number;
  cancelled: number;
};

// Parameters for fetching statistics
export type RequestStatisticsParams = {
  project__uuid: string;
};

// Update request input
export type UpdateRequestInput = {
  project__uuid: string;
  uuid: string;
  title?: string;
  description?: string;
  priority?: string;
  status?: string;
  complexity?: string;
  request_type?: string;
  estimation_lower_bound?: number;
  estimation_upper_bound?: number;
};
