import { routes } from "@/app/_constants/routes";
import { redirect } from "next/navigation";

export default function RequestsPage() {
  redirect(routes.dashboard);
}
