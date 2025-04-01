import { routes } from "@/constants/routes";
import { NextResponse, type NextRequest } from "next/server";

export async function guestMiddleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get("token");

  if (token) {
    url.pathname = routes.dashboard;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
