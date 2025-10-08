export type Feature = {
  title: string;
  description: string;
  icon?: string;
};

export type Benefit = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
};

export type PricingTier = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type FAQItem = {
  question: string;
  answer: string;
};
