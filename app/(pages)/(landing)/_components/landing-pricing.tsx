"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui";
import { routes } from "@constants/routes";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";

const pricingTiers = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for small teams getting started",
    features: [
      "Up to 10 team members",
      "Unlimited projects",
      "Basic task management",
      "5GB storage",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$79",
    description: "For growing teams with advanced needs",
    features: [
      "Up to 50 team members",
      "Unlimited projects",
      "Advanced task management",
      "50GB storage",
      "Priority support",
      "GitHub integration",
      "Custom workflows",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with specific requirements",
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "Enterprise features",
      "Unlimited storage",
      "24/7 dedicated support",
      "All integrations",
      "Custom development",
      "SLA guarantee",
    ],
    highlighted: false,
  },
];

export function LandingPricing() {
  const router = useRouter();

  return (
    <section id="pricing" className="bg-muted/50 py-20 md:py-28">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Choose the plan that&apos;s right for your team. No hidden fees,
            cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={tier.highlighted ? "border-primary shadow-lg" : ""}
            >
              <CardHeader>
                {tier.highlighted && (
                  <div className="text-xs font-semibold text-primary mb-2">
                    MOST POPULAR
                  </div>
                )}
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.price !== "Custom" && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={tier.highlighted ? "default" : "outline"}
                  onClick={() => router.push(routes.landing.packages)}
                >
                  {tier.price === "Custom" ? "Contact Sales" : "Get Started"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
