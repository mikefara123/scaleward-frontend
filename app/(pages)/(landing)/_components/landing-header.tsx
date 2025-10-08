"use client";

import { Button, ThemeToggleButton, useThemeTransition } from "@components/ui";
import { COOKIE_TOKEN_NAME } from "@constants/auth";
import { routes } from "@constants/routes";
import { Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function LandingHeader() {
  const { theme: currentTheme = "light", setTheme } = useTheme();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { startTransition } = useThemeTransition();

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${COOKIE_TOKEN_NAME}=`));
      setIsAuthenticated(!!token);
    };

    checkAuth();
  }, []);

  const toggleTheme = () => {
    startTransition(() => {
      setTheme(currentTheme === "light" ? "dark" : "light");
    });
  };
  const navigationItems = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link
          href={routes.landing.home}
          className="flex items-center space-x-2"
        >
          <span className="text-xl font-bold">Scaleward</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggleButton
            theme={currentTheme as "light" | "dark"}
            onClick={toggleTheme}
            variant="circle-blur"
            start="top-right"
          />
          {isAuthenticated ? (
            <Button onClick={() => router.push(routes.dashboard)}>
              Go to Dashboard
            </Button>
          ) : (
            <>
              <Button
                variant="ghost"
                onClick={() => router.push(routes.auth.login)}
              >
                Sign In
              </Button>
              <Button onClick={() => router.push(routes.auth.login)}>
                Get Started
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t">
          <nav className="container mx-auto flex flex-col gap-4 py-4">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-2">
              {isAuthenticated ? (
                <Button
                  onClick={() => {
                    router.push(routes.dashboard);
                    setIsMenuOpen(false);
                  }}
                  className="w-full"
                >
                  Go to Dashboard
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      router.push(routes.auth.login);
                      setIsMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={() => {
                      router.push(routes.auth.login);
                      setIsMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
