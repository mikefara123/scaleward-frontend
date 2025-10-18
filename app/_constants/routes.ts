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
  settings: {
    index: "/app/settings",
    environmentVariables: "/app/settings/environment-variables",
    secrets: "/app/settings/secrets",
    versionControl: {
      index: "/app/settings/version-control",
      github: "/app/settings/version-control/github",
      githubCallback: "/app/settings/version-control/github/callback",
      gitlab: "/app/settings/version-control/gitlab",
      gitlabCallback: "/app/settings/version-control/gitlab/callback",
      azure: "/app/settings/version-control/azure",
      upload: "/app/settings/version-control/upload-zip",
    },
  },
  knowledgeBase: "/app/knowledge-base",
  onboarding: {
    ai: "/onboarding",
    sourceCode: "/onboarding/source-code",
    paymentMethod: "/onboarding/payment-method",
  },
};
