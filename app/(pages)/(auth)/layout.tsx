import { CaptchaWrapper } from "@components/captcha";
import { DarkModeToggle } from "@components/layout/_components/dark-mode-toggle";
import AuthSidebar from "./_components/auth-sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CaptchaWrapper>
      <DarkModeToggle
        type="singleButton"
        className="absolute top-4 right-4 z-10 text-white"
      />
      <div className="bg-background grid h-full min-h-screen lg:grid-cols-2">
        <div className="flex justify-center px-4 py-20">
          <div className="w-full max-w-sm flex flex-col gap-6 items-center justify-center relative">
            {children}
          </div>
        </div>
        <AuthSidebar />
      </div>
    </CaptchaWrapper>
  );
}
