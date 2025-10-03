export const routes = {
  auth: {
    login: "/login",
    googleCallback: "/google/callback",
  },
  landing: {
    packages: "/packages",
    checkout: "/packages/checkout",
  },
  dashboard: "/",
  projects: "/projects",
  tasks: (uuid: string | null | undefined) =>
    uuid === undefined || uuid === null ? "/tasks" : `/tasks/${uuid}`,
  requests: (uuid: string | null | undefined) =>
    uuid === undefined || uuid === null ? "/requests" : `/requests/${uuid}`,
  pricing: "/pricing",
  businessAssistance: "/business-assistance",
  billing: "/billing",
  policy: "/policy",
  profile: "/profile",
  notifications: "/notifications",
  tickets: "/tickets",
  integrations: {
    github: "/integrations/github",
    githubRepositories: "/integrations/github/repositories",
  },
  onboarding: {
    ai: "/onboarding",
    sourceCode: "/onboarding/source-code",
    paymentMethod: "/onboarding/payment-method",
  },
};
