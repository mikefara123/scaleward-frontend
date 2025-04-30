import { COOKIE_TOKEN_NAME } from "@/app/auth";
import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

type VerifyOtpResponse = {
  status: number;
  message: string;
  result: {
    is_created: boolean;
    access: string;
    refresh: string;
    is_verified: boolean;
  };
};
// Define validation schema for OTP verification
const verifyOtpSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  otp: z.string().min(1, { message: "OTP is required" }),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate request body
    const result = verifyOtpSchema.safeParse(body);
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

    const { email, otp } = result.data;

    // Call the verifyOtp API endpoint
    const response = await axios.post<VerifyOtpResponse>(
      endpoints.accounts.auth.verifyOtp,
      {
        email,
        otp,
      }
    );

    // Extract token from response
    const token = response.data.result.access;
    const isVerified = response.data.result.is_verified;
    // Create response with the data

    if (!token) {
      const apiResponse = NextResponse.json(
        {
          isNewUser: response.data.result.is_created,
          success: true,
          message: response.data.message,
          status: response.data.status,
        },
        { status: 200 }
      );
      apiResponse.cookies.set({
        name: "isNewUser",
        value: response.data.result.is_created.toString(),
        path: "/",
        maxAge: 60 * 60 * 24 * 365, // 1 year
        sameSite: "strict",
      });
      return apiResponse;
    }

    const apiResponse = NextResponse.json(
      {
        success: true,
        ...response.data,
      },
      { status: 200 }
    );
    if (token) {
      if (!isVerified) {
        apiResponse.cookies.set({
          name: "isProfileComplete",
          value: "false",
          path: "/",
          maxAge: 60 * 60 * 24 * 365, // 1 year
          sameSite: "strict",
        });
      }
    }

    // Set cookie on the response
    apiResponse.cookies.set({
      name: COOKIE_TOKEN_NAME,
      value: token,
      path: "/",
      maxAge: 60 * 60 * 24 * 365, // 1 year
      sameSite: "strict",
    });

    return apiResponse;
  } catch (error: Error | any) {
    console.error("OTP verification error:", error);
    // Handle API errors
    const status = error?.status || 500;

    return NextResponse.json(error?.response?.data, { status });
  }
}
