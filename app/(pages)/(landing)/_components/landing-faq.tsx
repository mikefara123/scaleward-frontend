"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@components/ui";

const faqs = [
  {
    question: "How does the free trial work?",
    answer:
      "You can start with a 14-day free trial with no credit card required. You'll have full access to all features during the trial period.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use enterprise-grade encryption and follow industry best practices to ensure your data is always secure and private.",
  },
  {
    question: "Do you offer discounts for annual billing?",
    answer:
      "Yes, we offer a 20% discount when you choose annual billing instead of monthly billing.",
  },
  {
    question: "What integrations do you support?",
    answer:
      "We currently support GitHub, Slack, and various other popular tools. We're constantly adding new integrations based on user feedback.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can cancel your subscription at any time. There are no cancellation fees or long-term contracts.",
  },
];

export function LandingFaq() {
  return (
    <section id="faq" className="container mx-auto py-20 md:py-28">
      <div className="flex flex-col items-center gap-4 text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Frequently Asked Questions
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Have questions? We&apos;ve got answers. Can&apos;t find what
          you&apos;re looking for? Contact our support team.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
