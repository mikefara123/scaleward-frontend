export type PaymentMethodSetupResponse = {
  payment_method_connection_id: number;
  setup_intent: {
    id: string;
    client_secret: string;
  };
  message: string;
};
