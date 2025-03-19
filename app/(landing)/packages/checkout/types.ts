export type CheckoutSuccessResponse = {
  token: string;
  refresh: string;
  email: string;
  is_new_user: boolean;
  message: string;
  redirect_url: string;
};
