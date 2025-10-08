import { StatusHistoryType } from "@types";

// Define the RequestStatusHistory type
export type RequestStatusHistory = StatusHistoryType & {
  request: number;
};
