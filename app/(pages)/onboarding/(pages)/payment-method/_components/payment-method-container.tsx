"use client";

import { Button } from "@components/ui/button";
import { Card, CardContent } from "@components/ui/card";
import { Skeleton } from "@components/ui/skeleton";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useState } from "react";
import { useSetupPaymentMethods } from "../_hooks";
import { PaymentMethodForm } from "./payment-method-form";

// Initialize Stripe (replace with your actual publishable key)
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

export const PaymentMethodContainer = () => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const { data, isLoading, isError, error } = useSetupPaymentMethods();

  console.log(clientSecret);
  useEffect(() => {
    if (data?.setup_intent?.client_secret) {
      setClientSecret(data.setup_intent.client_secret);
    }
  }, [data]);

  if (isLoading) {
    return (
      <Card className="max-w-md mx-auto w-full mt-8">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-2/3 mx-auto" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <div className="max-w-md mx-auto text-center mt-8">
        <p className="text-red-500 mb-4">
          {error instanceof Error
            ? error.message
            : "Failed to load payment setup."}
        </p>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto w-full px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Add Payment Method
      </h1>
      {clientSecret ? (
        <Elements
          stripe={stripePromise}
          options={{
            clientSecret,
            appearance: {
              theme: "stripe",
              variables: {
                colorPrimary: "#10b981",
                borderRadius: "6px",
              },
            },
          }}
        >
          <PaymentMethodForm clientSecret={clientSecret} />
        </Elements>
      ) : (
        <p className="text-center text-gray-500">
          Setting up payment system...
        </p>
      )}
    </div>
  );
};
