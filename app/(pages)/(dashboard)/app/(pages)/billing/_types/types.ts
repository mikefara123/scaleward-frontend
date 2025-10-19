export type PackageType = "gold" | "silver" | "bronze" | "diamond";
export type PackagePeriod = "MONTH" | "YEAR" | "WEEK" | "DAY";
export type PackagePrice = {
  id: number;
  uuid: string;
  stripe_price_id: string;
  currency: string;
  amount: string;
  recurring_interval: PackagePeriod;
};

export type Package = {
  id: number;
  uuid: string;
  name: string;
  description: string;
  stripe_product_id: string;
  package_type: PackageType;
  system_package: boolean;
  is_active: boolean;
  features: string[];
  metadata: {
    [key: string]: string;
  };
  prices: PackagePrice[];
};

export type Subscription = {
  uuid: string;
  package: Package;
  subscription_id: string;
  cancel_at_period_end: boolean;
  id: number;
  status: string;
  next_payment: string;
};

export type Invoice = {
  id: number;
  invoice_id: string;
  status: string;
  amount_due: number;
  amount_paid: number;
  period_start: string;
  period_end: string;
  paid: boolean;
  created_at: string;
  payment_url: string | null;
};

export type PaymentMethod = {
  id: string;
  type: string;
  card: {
    brand: string;
    checks: {
      address_line1_check: string | null;
      address_postal_code_check: string;
      cvc_check: string;
    };
    country: string;
    display_brand: string;
    exp_month: number;
    exp_year: number;
    fingerprint: string;
    funding: string;
    generated_from: string | null;
    last4: string;
    networks: {
      available: string[];
      preferred: string | null;
    };
    regulated_status: string;
    three_d_secure_usage: {
      supported: boolean;
    };
    wallet: string | null;
  };
  display_info: {
    card_brand: string;
    last4: string;
    exp_month: number;
    exp_year: number;
  };
};

export type CreditTransaction = {
  id: number;
  amount: number;
  transaction_type: "deposit" | "withdraw";
  balance_after: number;
  description: string;
  reference_id: string;
  created_at: string;
};

export type CreditSummary = {
  available: number;
  consumed: number;
  held: number;
  total: number;
};

export type PaymentInfo = {
  credit_balance: number;
  current_subscription: Subscription | null;
  credit_summary: CreditSummary;
  payment_methods: PaymentMethod[];
  recent_invoices: Invoice[];
  recent_credit_transactions: CreditTransaction[];
  stripe_customer_portal_url: string;
  stripe_invoices_portal_url: string;
  stripe_payment_methods_portal_url: string;
};
