import { Metadata } from "next";
import { UnifiedLoginForm } from "./_components";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your Scaleward account to access project management tools, track requests, and collaborate with your team.",
  keywords: [
    "login",
    "sign in",
    "authentication",
    "project management",
    "scaleward",
  ],
  alternates: {
    canonical: "/login",
  },
};

export default function LoginPage() {
  return <UnifiedLoginForm />;
}
