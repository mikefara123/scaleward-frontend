import { OnboardingChatContainer } from "./_components";

export default function OnboardingPage() {
  return (
    <div className="flex h-[calc(100vh-var(--header-height)-var(--onboarding-statusbar-height))] w-full flex-col overflow-hidden">
      <OnboardingChatContainer />
    </div>
  );
}
