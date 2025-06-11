import { Metadata } from "next";
import { OnboardingChatContainer } from "./_components";

export const metadata: Metadata = {
  title: "Onboarding | Scaleward",
  description:
    "Get started with Scaleward by completing your onboarding process",
};

export default function OnboardingPage() {
  return (
    <div className="flex h-[calc(100vh-32px-var(--header-height)-var(--onboarding-statusbar-height))] w-full flex-col overflow-hidden">
      <OnboardingChatContainer />
    </div>
  );
}
