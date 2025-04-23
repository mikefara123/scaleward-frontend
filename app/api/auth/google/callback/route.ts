import { COOKIE_TOKEN_NAME } from "@/app/auth";
import { routes } from "@/constants/routes";
import { CookieStore } from "@/lib/cookie-store";
import axios from "@/services/axios";
import endpoints from "@/services/endpoints";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");

  if (!code) {
    return redirect(`${routes.auth.login}?error=NoCodeProvided`);
  }

  try {
    // Exchange the authorization code for tokens with your API
    const response = await axios.post(endpoints.accounts.auth.google, {
      code,
    });

    if (response.status === 200 && response.data?.token) {
      // Store the auth token in a cookie
      CookieStore.set(COOKIE_TOKEN_NAME, response.data.token);

      // Redirect to dashboard or desired page after successful authentication
      return redirect(routes.dashboard);
    } else {
      // Handle unsuccessful authentication
      return redirect(`${routes.auth.login}?error=AuthenticationFailed`);
    }
  } catch (error: any) {
    console.error("Error in Google callback:", error, error?.response);
    // Add error information to the URL for debugging in development
    const errorMessage =
      process.env.NODE_ENV === "development"
        ? `&errorMessage=${encodeURIComponent(String(error))}`
        : "";
    return redirect(
      `${routes.auth.login}?error=AuthenticationError${errorMessage}`
    );
  }
}
