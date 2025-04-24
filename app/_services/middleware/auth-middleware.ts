import { COOKIE_TOKEN_NAME } from "@/app/auth";
import { routes } from "@/constants/routes";
import { NextResponse, type NextRequest } from "next/server";

export async function authMiddleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get(COOKIE_TOKEN_NAME);
  const isProfileComplete = req.cookies.get("isProfileComplete");

  if (!token) {
    url.pathname = routes.auth.login;
    return NextResponse.redirect(url);
  }
  if (isProfileComplete?.value === "false") {
    if (url.pathname === routes.updateInformation) {
      return NextResponse.next();
    }
    url.pathname = routes.updateInformation;
    return NextResponse.redirect(url);
  }
  if (url.pathname === routes.updateInformation) {
    url.pathname = routes.dashboard;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
