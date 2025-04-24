export type PackageType = "gold" | "silver" | "bronze" | "diamond";
export type PackagePeriod = "month" | "year" | "week" | "day";
export type PackagePrices = {
  amount: string;
  currency: string;
  id: number;
  recurring_interval: PackagePeriod;
  stripe_price_id: string;
  uuid: string;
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
  metadata: string;
  prices: PackagePrices[];
};

export type PackageListProps = {
  packages: Package[];
};

export type PackageItemProps = {
  uuid: string;
  name: string;
  price: string;
  payload: {
    package_id: string;
    stripe_price_id: string;
    package_price_id: string;
    amount: string;
  };
  description: string;
  features: string[];
  popular: boolean;
  period?: PackagePeriod;
};

export type CheckoutParams = {
  package_id: string;
  package_price_id: string;
  stripe_price_id: string;
  amount: string;
  email?: string;
};
