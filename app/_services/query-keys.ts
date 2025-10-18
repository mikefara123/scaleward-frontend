const queryKeys = {
  projects: {
    list: "projects",
    assignedUserRole: "assigned-user-role",
    assignedUsers: "assigned-users",
    roles: "project-roles",
    repositories: () => ["projects", "github-repositories"] as const,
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
  knowledgeBase: {
    all: ["knowledge-base"] as const,
    lists: () => [...queryKeys.knowledgeBase.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.knowledgeBase.lists(), { filters }] as const,
    details: () => [...queryKeys.knowledgeBase.all, "detail"] as const,
    detail: (id: number) => [...queryKeys.knowledgeBase.details(), id] as const,
    byProject: (projectId: number) =>
      [...queryKeys.knowledgeBase.all, "project", projectId] as const,
    status: (id: number) =>
      [...queryKeys.knowledgeBase.all, "status", id] as const,
    analyses: {
      all: ["analyses"] as const,
      list: (kbId: number) => ["analyses", "kb", kbId] as const,
      detail: (id: number) => ["analyses", id] as const,
    },
    artifacts: {
      all: ["artifacts"] as const,
      byAnalysis: (analysisId: number) =>
        ["artifacts", "analysis", analysisId] as const,
      byType: (kbId: number, type: string) =>
        ["artifacts", "kb", kbId, "type", type] as const,
    },
    documents: {
      all: ["documents"] as const,
      list: (kbId: number) => ["documents", "kb", kbId] as const,
      detail: (id: number) => ["documents", id] as const,
    },
  },
  environmentVariables: {
    all: ["environment-variables"] as const,
    list: (projectId: number) =>
      [...queryKeys.environmentVariables.all, "list", projectId] as const,
  },
};

export default queryKeys;
