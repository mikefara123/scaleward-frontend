/**
 * Settings Index Page
 * Redirects to the default settings tab (Version Control - GitHub)
 */

import { routes } from "@/app/_constants/routes";
import { redirect } from "next/navigation";

export default function SettingsPage() {
  redirect(routes.settings.versionControl.github);
}
