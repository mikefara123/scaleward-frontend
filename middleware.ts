import { middlewareHandler } from "@/services/middleware";
import { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  return middlewareHandler(req);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - _next/images (additional image optimization files)
     * - static/images (custom static images)
     * - favicon.ico (favicon file)
     */
    "/((?!api|token|creative/p/|_next/static|_next/image|_next/images|static/images|favicon.ico).*)",
  ],
};
