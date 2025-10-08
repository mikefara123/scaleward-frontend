import { Card, CardContent, CardHeader } from "@components/ui";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "TechCorp",
    content:
      "Scaleward has completely transformed how our team manages projects. The intuitive interface and powerful features make it easy to stay organized and on track.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Engineering Lead",
    company: "Innovate Inc",
    content:
      "The GitHub integration is a game-changer. We can track code changes alongside project tasks seamlessly. Highly recommend!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Startup Founder",
    company: "GrowthLabs",
    content:
      "As a small team, we needed a solution that was both powerful and affordable. Scaleward delivers on both fronts. Couldn't be happier!",
    rating: 5,
  },
];

export function LandingTestimonials() {
  return (
    <section className="container mx-auto py-20 md:py-28">
      <div className="flex flex-col items-center gap-4 text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Loved by Teams Worldwide
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          See what our customers have to say about their experience with
          Scaleward.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name}>
            <CardHeader>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground italic">
                &quot;{testimonial.content}&quot;
              </p>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
