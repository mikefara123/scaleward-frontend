const prefix = "/stripe";

const stripe = {
  checkout: `${prefix}/checkout/`,
  cancel: `${prefix}/checkout/cancel/`,
  success: `${prefix}/checkout/success/`,
  paymentMethod: `${prefix}/payment-method/`,
};

export default stripe;
