export const routes = {
  auth: {
    login: "/login",
    verifyOtp: "/verify-otp",
    googleCallback: "/google/callback",
  },
  landing: {
    packages: "/packages",
    checkout: "/packages/checkout",
  },
  dashboard: "/",
  updateInformation: "/update-information",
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
  onboarding: {
    ai: "/onboarding",
    sourceCode: "/onboarding/source-code",
    paymentMethod: "/onboarding/payment-method",
  },
};
