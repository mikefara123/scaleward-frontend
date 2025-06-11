"use client";

import { PackageList } from "./_components";
import { useGetPackages } from "./_hooks";

// Note: This is a client component, so metadata should be added to layout.tsx

const PackagesPage = () => {
  const { data: packagesData } = useGetPackages();

  const packages = packagesData?.result;
  return (
    <>
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
          Simple, transparent pricing
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose the perfect plan for your needs. Always know what you&apos;ll
          pay.
        </p>
      </div>
      {packages && packages?.length > 0 && <PackageList packages={packages} />}
    </>
  );
};

export default PackagesPage;
