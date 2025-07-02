import { Logo } from "@components/layout/_components/logo";
import { Typography } from "@components/ui";
import { LoginStep } from "../_types";

type LoginHeaderProps = {
  currentStep: LoginStep;
};

export function LoginHeader({ currentStep }: LoginHeaderProps) {
  return (
    <div className="flex flex-col items-start gap-3 w-full">
      <div className="flex flex-col items-center gap-2 font-medium">
        <div className="flex items-center justify-center">
          <Logo />
        </div>
        <span className="sr-only">Scaleward Inc.</span>
      </div>
      <Typography variant="title_02" className="font-bold">
        {currentStep === "email" ? "Sign in" : "Verify your OTP"}
      </Typography>
    </div>
  );
}
