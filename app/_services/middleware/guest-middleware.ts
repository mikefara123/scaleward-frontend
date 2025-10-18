import { COOKIE_TOKEN_NAME } from "@constants/auth";
import { routes } from "@constants/routes";
import { NextResponse, type NextRequest } from "next/server";

export async function guestMiddleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get(COOKIE_TOKEN_NAME);

  // Allow both authenticated and unauthenticated users to see landing pages
  if (
    url.pathname === routes.landing.home ||
    url.pathname === routes.landing.packages ||
    url.pathname === routes.landing.checkout
  ) {
    return NextResponse.next();
  }

  // Allow OAuth callback pages to complete regardless of auth state
  if (
    url.pathname === routes.settings.versionControl.githubCallback ||
    url.pathname === routes.settings.versionControl.gitlabCallback
  ) {
    return NextResponse.next();
  }

  // Redirect authenticated users from auth pages to dashboard
  if (token) {
    url.pathname = routes.dashboard;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}
