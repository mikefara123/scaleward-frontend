const prefix = "/packages";

const packages = {
  list: `${prefix}/`,
  cancel: `${prefix}/cancel-subscription`,
  status: `/stripe/subscription/status`,
  subscription: `/stripe/subscription`,
  subscriptionStatus: `/stripe/subscription/status`,
};

export default packages;
