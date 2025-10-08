"use client";

import { Button } from "@components/ui";
import { routes } from "@constants/routes";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export function LandingCta() {
  const router = useRouter();

  return (
    <section className="bg-primary text-primary-foreground py-20 md:py-28">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl">
            Join thousands of teams already using Scaleward to manage their
            projects more efficiently. Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => router.push(routes.auth.login)}
              className="gap-2"
            >
              Get Started Free
              <ArrowRight size={18} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => router.push(routes.landing.packages)}
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
            >
              View Pricing
            </Button>
          </div>
          <p className="text-sm opacity-75 mt-2">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
