"use client";

import { Button } from "@components/ui/button";
import { Card, CardContent, CardFooter } from "@components/ui/card";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";
import { toast } from "sonner";
import { usePaymentMethodsCallback } from "../_hooks";

type PaymentMethodFormProps = {
  clientSecret: string;
};

export const PaymentMethodForm = ({ clientSecret }: PaymentMethodFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);

  const { mutate: addPaymentMethod, isPending } = usePaymentMethodsCallback();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js has not loaded yet
      return;
    }

    setIsProcessing(true);
    setCardError(null);

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setIsProcessing(false);
      return;
    }

    try {
      const { error, setupIntent } = await stripe.confirmCardSetup(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: "Customer Name", // This could be fetched from user profile or form
            },
          },
        }
      );

      if (error) {
        setCardError(
          error.message || "An error occurred with your payment method"
        );
        return;
      }

      if (setupIntent) {
        // Call the callback endpoint to confirm payment method setup
        addPaymentMethod(
          {
            setup_intent_id: setupIntent.id,
          },
          {
            onSuccess: () => {
              toast.success("Payment method added successfully!");
              // Redirect or update UI as needed
            },
            onError: (error) => {
              toast.error(
                error instanceof Error
                  ? error.message
                  : "Failed to add payment method. Please try again."
              );
            },
          }
        );
      }
    } catch (error) {
      setCardError("An unexpected error occurred. Please try again.");
      console.error("Payment error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="w-full">
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="card-element"
                className="text-sm font-medium text-foreground"
              >
                Card details
              </label>
              <div className="p-3 border rounded-md bg-white">
                <CardElement
                  id="card-element"
                  options={{
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#424770",
                        "::placeholder": {
                          color: "#aab7c4",
                        },
                      },
                      invalid: {
                        color: "#9e2146",
                      },
                    },
                  }}
                  onChange={(e) => {
                    setCardError(e.error ? e.error.message : null);
                  }}
                />
              </div>
              {cardError && (
                <p className="text-sm text-red-500 mt-1">{cardError}</p>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full mt-2"
            disabled={!stripe || isProcessing || isPending}
          >
            {isProcessing || isPending ? "Processing..." : "Add Payment Method"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
