import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

type Response = {
  message: string;
  result: {
    otp: string;
    otp_duration_as_seconds: number;
  };
  status: number;
};

export type SendOtpResponse = {
  message: string;
  otp: string;
  otp_duration_as_seconds: number;
  status: number;
};

// Define validation schema - only email required
const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate request body
    const result = loginSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          issues: result.error.issues,
        },
        { status: 422 }
      );
    }

    const { email } = result.data;

    // Call the sendOtp API endpoint
    const response = await axios.post<Response>(
      endpoints.accounts.auth.sendOtp,
      {
        email,
      }
    );

    // Return successful response
    return NextResponse.json({
      otp: response.data.result.otp,
      otp_duration_as_seconds: response.data.result.otp_duration_as_seconds,
      message: response.data.message,
      status: response.data.status,
    });
  } catch (error: Error | any) {
    console.error("Send OTP error:", error);

    // Handle API errors
    const status = error?.status || 500;

    return NextResponse.json(error?.response?.data, { status });
  }
}
