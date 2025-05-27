import {
  QueryKey,
  UseQueryOptions as UseQueryOptionsType,
} from "@tanstack/react-query";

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

export type UseQueryOptions<T> = Omit<
  UseQueryOptionsType<T, Error, T, QueryKey>,
  "queryFn" | "queryKey"
>;
