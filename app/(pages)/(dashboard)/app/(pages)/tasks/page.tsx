import { routes } from "@/app/_constants/routes";
import { redirect } from "next/navigation";

export default function TasksPage() {
  redirect(routes.dashboard);
}
