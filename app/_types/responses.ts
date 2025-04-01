export type Response<T> = {
  result: T;
  message: string;
  status: number;
};

export type PaginatedResponse<T> = {
  results: T[];
  count: number;
  next: string;
  previous: string;
};
