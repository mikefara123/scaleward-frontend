import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knowledge Base | EZPZ",
  description: "AI-powered codebase analysis and documentation",
};

export default function KnowledgeBaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

