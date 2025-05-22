const prefix = "/onboarding";

const onboarding = {
  status: `${prefix}/status/`,
  sourceCode: {
    sourceCodeConnections: `${prefix}/source-code-connections/`,
    uploadZip: `${prefix}/source-code-connections/upload-zip/`,
    githubManual: `${prefix}/source-code-connections/github-manual-access/`,
  },
  paymentMethods: {
    setup: `${prefix}/payment-methods/setup/`,
    callback: `${prefix}/payment-methods/callback/`,
  },
};

export default onboarding;
