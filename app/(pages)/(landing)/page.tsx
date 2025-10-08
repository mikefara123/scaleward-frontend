import { Metadata } from "next";
import {
  LandingBenefits,
  LandingCta,
  LandingFaq,
  LandingFeatures,
  LandingFooter,
  LandingHeader,
  LandingHero,
  LandingPricing,
  LandingTestimonials,
} from "./_components";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Streamline your project management with Scaleward. Track tasks, manage requests, collaborate with your team, and deliver projects on time.",
  alternates: {
    canonical: "/",
  },
};

export default function LandingPage() {
  return (
    <>
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
        <LandingBenefits />
        <LandingTestimonials />
        <LandingPricing />
        <LandingFaq />
        <LandingCta />
      </main>
      <LandingFooter />
    </>
  );
}
