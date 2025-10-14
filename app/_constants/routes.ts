export const routes = {
  auth: {
    login: "/login",
    googleCallback: "/google/callback",
  },
  landing: {
    home: "/",
    packages: "/packages",
    checkout: "/packages/checkout",
  },
  dashboard: "/app",
  projects: "/app/projects",
  tasks: (uuid: string | null | undefined) =>
    uuid === undefined || uuid === null ? "/app/tasks" : `/app/tasks/${uuid}`,
  requests: (uuid: string | null | undefined) =>
    uuid === undefined || uuid === null
      ? "/app/requests"
      : `/app/requests/${uuid}`,
  pricing: "/app/pricing",
  businessAssistance: "/app/business-assistance",
  billing: "/app/billing",
  policy: "/app/policy",
  profile: "/app/profile",
  notifications: "/app/notifications",
  tickets: "/app/tickets",
  integrations: {
    github: "/app/integrations/github",
  },
  knowledgeBase: "/app/knowledge-base",
  onboarding: {
    ai: "/onboarding",
    sourceCode: "/onboarding/source-code",
    paymentMethod: "/onboarding/payment-method",
  },
};
