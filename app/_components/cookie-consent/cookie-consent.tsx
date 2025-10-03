"use client";

import { Button } from "@components/ui";
import { CookieStore } from "@lib/cookie-store";
import { cn } from "@lib/utils";
import { CookieIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { CookiePolicyDialog } from "./cookie-policy-dialog";

const COOKIE_NAME = "cookieConsent";
const COOKIE_EXPIRY = new Date(Date.now() + 6 * 30 * 24 * 60 * 60 * 1000);
const ANIMATION_DELAY = 700;

export const CookieConsent = ({
  variant = "default",
}: {
  variant?: "default" | "small";
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const handleAccept = () => {
    setIsOpen(false);

    try {
      CookieStore.set(COOKIE_NAME, "true", COOKIE_EXPIRY);
    } catch (error) {
      console.error("Failed to set cookie:", error);
    }

    setTimeout(() => {
      setIsHidden(true);
    }, ANIMATION_DELAY);
  };

  const handleDecline = () => {
    setIsOpen(false);

    setTimeout(() => {
      setIsHidden(true);
    }, ANIMATION_DELAY);
  };

  const checkCookieConsent = () => {
    try {
      return CookieStore.get(COOKIE_NAME) === "true";
    } catch (error) {
      console.error("Failed to read cookies:", error);
      return false;
    }
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const hasConsented = checkCookieConsent();
  useEffect(() => {
    if (!isMounted || hasConsented) return;

    setIsOpen(true);
    setTimeout(() => {
      setIsHidden(false);
    }, ANIMATION_DELAY);
  }, [hasConsented, isMounted]);

  const containerClasses = cn(
    "fixed z-52 bottom-0 right-0 sm:right-4 sm:bottom-4 w-full sm:max-w-md duration-700",
    isOpen
      ? "transition-[opacity,transform] translate-y-0 opacity-100"
      : "transition-[opacity,transform] translate-y-8 opacity-0",
    isHidden && "hidden"
  );

  // Don't render anything until mounted (prevents hydration mismatch)
  if (!isMounted) return null;
  
  if (hasConsented) return null;

  const CookieContent = () => (
    <>
      <div className="text-sm font-normal text-start">
        We use cookies to ensure you get the best experience on our website. For
        more information on how we use cookies, please see our{" "}
        <CookiePolicyDialog>cookie policy</CookiePolicyDialog>.
        <br />
        <br />
        <span className="text-xs">
          By clicking &quot;
          <span className="font-medium opacity-80">Accept</span>&quot;, you
          agree to our use of cookies.
        </span>
        <br />
        <CookiePolicyDialog>Learn more.</CookiePolicyDialog>
      </div>
    </>
  );

  const CookieHeader = () => (
    <div className="flex items-center justify-between">
      <h1 className="text-lg font-medium">We use cookies</h1>
      <CookieIcon className="h-[1.2rem] w-[1.2rem]" />
    </div>
  );

  if (variant === "small") {
    return (
      <div className={containerClasses}>
        <div className="m-3 dark:bg-card bg-background border border-border rounded-lg">
          <div className="p-3">
            <CookieHeader />
          </div>

          <div className="px-3 -mt-2">
            <p className="text-sm text-left text-muted-foreground">
              We use cookies to ensure you get the best experience on our
              website. For more information on how we use cookies, please see
              our <CookiePolicyDialog>cookie policy</CookiePolicyDialog>.
            </p>
          </div>

          <div className="p-3 flex items-center gap-2 mt-2 border-t">
            <Button
              onClick={handleDecline}
              className="flex-1 rounded-full"
              variant="outline"
            >
              Decline
            </Button>
            <Button onClick={handleAccept} className="flex-1 rounded-full">
              Accept
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <div className="dark:bg-card bg-background rounded-md m-3 border border-border shadow-lg">
        <div className="grid gap-2">
          <div className="border-b border-border h-14 flex items-center justify-between p-4">
            <CookieHeader />
          </div>

          <div className="p-4">
            <CookieContent />
          </div>

          <div className="flex gap-2 p-4 py-5 border-t border-border dark:bg-background/20">
            <Button
              onClick={handleDecline}
              variant="outline"
              className="flex-1"
            >
              Decline
            </Button>
            <Button onClick={handleAccept} className="flex-1">
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
