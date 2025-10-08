import { Clock, Shield, Target, TrendingUp } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Stay Focused",
    description:
      "Eliminate distractions and keep your team focused on what matters most with clear priorities and organized workflows.",
  },
  {
    icon: TrendingUp,
    title: "Boost Productivity",
    description:
      "Increase team efficiency by up to 40% with streamlined processes and automated task management.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Your data is protected with enterprise-grade security, encryption, and compliance standards.",
  },
  {
    icon: Clock,
    title: "Save Time",
    description:
      "Reduce administrative overhead and spend more time on high-value work that drives results.",
  },
];

export function LandingBenefits() {
  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            Why Teams Choose Scaleward
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Join thousands of teams who have transformed their workflow with our
            platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex gap-4 p-6 rounded-lg bg-background border"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
