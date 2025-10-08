"use client";

import { Button } from "@components/ui";
import { routes } from "@constants/routes";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export function LandingHero() {
  const router = useRouter();

  return (
    <section className="container mx-auto flex flex-col items-center justify-center gap-8 py-20 md:py-28">
      <div className="flex flex-col items-center gap-6 text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Project Management Made <span className="text-primary">Simple</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
          Streamline your workflow, track tasks, manage requests, and
          collaborate with your team—all in one powerful platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button
            size="lg"
            onClick={() => router.push(routes.auth.login)}
            className="gap-2"
          >
            Get Started Free
            <ArrowRight size={18} />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              document
                .getElementById("features")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Learn More
          </Button>
        </div>
      </div>

      {/* Hero Image/Illustration Placeholder */}
      <div className="w-full max-w-5xl mt-12">
        <div className="aspect-video rounded-lg border bg-muted flex items-center justify-center">
          <p className="text-muted-foreground text-sm">
            Dashboard Preview Coming Soon
          </p>
        </div>
      </div>
    </section>
  );
}
