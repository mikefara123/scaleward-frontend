import { COOKIE_TOKEN_NAME } from "@/app/auth";
import { routes } from "@constants/routes";
import { NextResponse, type NextRequest } from "next/server";

export async function authMiddleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get(COOKIE_TOKEN_NAME);

  if (!token) {
    url.pathname = routes.auth.login;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}
