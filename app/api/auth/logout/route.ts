import { COOKIE_TOKEN_NAME } from "@constants/auth";
import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json(
    { success: true, message: "Logged out successfully" },
    { status: 200 }
  );

  response.cookies.delete(COOKIE_TOKEN_NAME);

  return response;
}
