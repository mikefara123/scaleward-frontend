import { Pagination } from "@/types";

export type RequestStatus =
  | "toDo"
  | "inReview"
  | "pending"
  | "inProgress"
  | "completed"
  | "cancelled";

export type RequestPriority = "low" | "medium" | "high" | "critical";

export type RequestComplexity = "small" | "medium" | "large" | "epic";

export type RequestType =
  | "issue"
  | "feature"
  | "optimization"
  | "setup"
  | "bug"
  | "other";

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
  status: RequestStatus;
  priority: RequestPriority;
  complexity: RequestComplexity;
  request_type: RequestType;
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
  priority?: RequestPriority;
  attachments?: string[];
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
