/**
 * Version Control Index Page
 * Redirects to GitHub tab by default
 */

import { routes } from "@/app/_constants/routes";
import { redirect } from "next/navigation";

export default function VersionControlPage() {
  redirect(routes.settings.versionControl.github);
}
