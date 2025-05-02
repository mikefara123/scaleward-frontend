import { redirect } from "next/navigation";

export async function GET() {
  const googleAuthUrl = "https://accounts.google.com/o/oauth2/v2/auth";
  const params = new URLSearchParams({
    client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "",
    redirect_uri: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI || "",
    response_type: "code",
    scope: "email profile",
    prompt: "select_account",
  });

  return redirect(`${googleAuthUrl}?${params.toString()}`);
}
