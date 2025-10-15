"use client";

import { useEffect, useState } from "react";

type CreditUsage = {
  used: number;
  total: number;
  percentage: number;
};

/**
 * Hook to fetch and manage credit usage data
 * Currently returns mock data - will be replaced with real API call
 */
export function useCreditUsage() {
  const [creditUsage, setCreditUsage] = useState<CreditUsage>({
    used: 450,
    total: 1000,
    percentage: 45,
  });
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for now - will be replaced with actual API call
  useEffect(() => {
    // Simulating API call
    setIsLoading(true);
    const timer = setTimeout(() => {
      setCreditUsage({
        used: 450,
        total: 1000,
        percentage: 45,
      });
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Color coding based on percentage
  const getColorClass = () => {
    if (creditUsage.percentage < 50) return "bg-green-500";
    if (creditUsage.percentage < 80) return "bg-yellow-500";
    return "bg-red-500";
  };

  return {
    creditUsage,
    isLoading,
    colorClass: getColorClass(),
  };
}
