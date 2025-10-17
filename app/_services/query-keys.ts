const queryKeys = {
  projects: {
    list: "projects",
    assignedUserRole: "assigned-user-role",
    assignedUsers: "assigned-users",
    roles: "project-roles",
    repositories: (projectId: number) => ["projects", projectId, "github-repositories"] as const,
  },
  accounts: {
    users: {
      staff: "staff",
    },
  },
  requests: {
    list: "requests",
    detail: "requests/detail",
    statistics: "requests/statistics",
  },
  tasks: {
    list: "tasks",
    detail: "tasks/detail",
    statistics: "tasks/statistics",
  },
  tickets: {
    list: "tickets",
    detail: "tickets/detail",
  },
  profile: "profile",
  packages: "packages",
  checkoutSuccess: "checkout-success",
  onboarding: {
    status: "onboarding/status",
    paymentMethodsSetup: "onboarding/payment-methods/setup",
    sourceCodeConnections: "onboarding/source-code-connections",
  },
  billings: {
    paymentInfo: "payment-info",
    currentPlan: "current-plan",
  },
  legal: {
    terms: "legal/terms",
    privacy: "legal/privacy",
  },
  core: {
    recaptchaKey: "recaptcha-key",
  },
  github: {
    all: ["github"] as const,
    connection: () => [...queryKeys.github.all, "connection"] as const,
    repositories: (filters?: { page?: number; per_page?: number }) =>
      [...queryKeys.github.all, "repositories", filters] as const,
  },
  environmentVariables: {
    all: ["environment-variables"] as const,
    list: (projectId: number) => [...queryKeys.environmentVariables.all, "list", projectId] as const,
  },
};

export default queryKeys;
