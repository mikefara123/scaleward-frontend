"use client";
import { Toaster } from "@components/ui";
import { getQueryClient } from "@services/get-query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { SessionProvider } from "next-auth/react";
import type * as React from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        {children}
        <ReactQueryDevtools buttonPosition="top-left" />
        <Toaster position="bottom-center" />
      </QueryClientProvider>
    </SessionProvider>
  );
}
