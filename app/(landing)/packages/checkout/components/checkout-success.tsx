"use client";

import { useSearchParams } from "next/navigation";
import useCheckoutSuccess from "../hooks/useCheckoutSuccess";

export default function CheckoutSuccess() {
  const searchParams = useSearchParams();
  const session_id = searchParams.get("session_id");
  const { data } = useCheckoutSuccess(session_id ?? "");

  return <div>{data?.result.message}</div>;
}
