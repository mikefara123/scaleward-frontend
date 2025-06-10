const queryKeys = {
  projects: {
    list: "projects",
    assignedUserRole: "assigned-user-role",
    assignedUsers: "assigned-users",
    roles: "project-roles",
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
};

export default queryKeys;
