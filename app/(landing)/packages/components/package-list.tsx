import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "next/navigation";
import useCheckout from "../checkout/hooks/useCheckout";
import {
  CheckoutParams,
  Package,
  PackageItemProps,
  PackageListProps,
  PackagePeriod,
} from "../types";
import PackageItem from "./package-item";

const PackageList = ({ packages }: PackageListProps) => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const { mutateAsync: checkout } = useCheckout();
  const groupPackagesByPeriod = (packageList: Package[]) => {
    const initialGroups = {
      month: [],
      year: [],
      week: [],
      day: [],
    } as Record<PackagePeriod, PackageItemProps[]>;

    return packageList.reduce((acc, pkg) => {
      // A package can have multiple prices with different intervals
      pkg.prices.forEach((price) => {
        const period = price.recurring_interval;
        if (!acc[period]) acc[period] = [];
        // Only add the package if it's not already in this period group
        if (!acc[period].find((p) => p.uuid === pkg.uuid)) {
          acc[period].push({
            uuid: pkg.uuid,
            name: pkg.name,
            price: price.amount,
            payload: {
              package_id: pkg.id.toString(),
              stripe_price_id: price.stripe_price_id,
              package_price_id: price.id.toString(),
              amount: price.amount,
            },
            description: pkg.description,
            features: pkg.features,
            popular: pkg.package_type === "gold",
          });
        }
      });
      return acc;
    }, initialGroups);
  };

  const groupedPackages = groupPackagesByPeriod(packages);

  const handleCheckout = (payload: CheckoutParams) => {
    if (!email) return;
    const data = {
      ...payload,
      email,
    };
    checkout(data);
  };

  return (
    <Tabs defaultValue="month" className="max-w-4xl mx-auto mb-16">
      <div className="flex justify-center mb-8">
        <TabsList>
          <TabsTrigger value="month">Monthly</TabsTrigger>
          <TabsTrigger value="year">Annually (Save 20%)</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent
        value="month"
        className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-6"
      >
        {groupedPackages.month.map((pack) => (
          <PackageItem
            key={pack.uuid}
            {...pack}
            onCheckout={() => handleCheckout(pack.payload)}
          />
        ))}
      </TabsContent>
      <TabsContent
        value="year"
        className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-6"
      >
        {groupedPackages.year.map((pack) => (
          <PackageItem
            key={pack.uuid}
            {...pack}
            onCheckout={() => handleCheckout(pack.payload)}
          />
        ))}
      </TabsContent>
    </Tabs>
  );
};

export default PackageList;
