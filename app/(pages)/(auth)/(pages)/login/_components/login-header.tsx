import Logo from "@components/layout/_components/logo";
import { LoginStep } from "../_types";

type LoginHeaderProps = {
  currentStep: LoginStep;
};

export function LoginHeader({ currentStep }: LoginHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-col items-center gap-2 font-medium">
        <div className="flex items-center justify-center">
          <Logo />
        </div>
        <span className="sr-only">Scaleward Inc.</span>
      </div>
      <h1 className="text-xl font-bold">
        {currentStep === "email" ? "Welcome to Scaleward" : "Verify your OTP"}
      </h1>
    </div>
  );
}
