const prefix = "/payments";

const billings = {
  invoices: `${prefix}/invoices`,
  subscriptions: `${prefix}/subscriptions`,
  paymentInfo: `${prefix}/payment-info`,
  currentPlan: `${prefix}/subscription/current`,
};

export default billings;
