import { Metadata } from "next";
import { SourceCodeContainer } from "./_components";

export const metadata: Metadata = {
  title: "Source Code Setup | Onboarding | EZPZ",
  description: "Configure your source code repository for EZPZ integration",
};

export default function OnboardingPage() {
  return (
    <div className="flex w-full flex-col overflow-hidden">
      <SourceCodeContainer />
    </div>
  );
}
