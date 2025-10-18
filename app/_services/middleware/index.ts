import { routes } from "@constants/routes";
import { NextResponse, type NextRequest } from "next/server";
import { authMiddleware } from "./auth-middleware";
import { guestMiddleware } from "./guest-middleware";

async function middlewareHandler(req: NextRequest) {
  const isGet = req.method === "GET";

  if (!isGet) {
    return NextResponse.next();
  }

  const PUBLIC_PAGES = [
    routes.landing.home,
    routes.auth.login,
    routes.auth.googleCallback,
    routes.landing.packages,
    routes.landing.checkout,
    routes.settings.versionControl.githubCallback,
    routes.settings.versionControl.gitlabCallback,
  ];
  const url = req.nextUrl;

  const isPublicPage = PUBLIC_PAGES.includes(url.pathname);

  if (isPublicPage) {
    return guestMiddleware(req);
  }

  return authMiddleware(req);
}

export { authMiddleware, guestMiddleware, middlewareHandler };
