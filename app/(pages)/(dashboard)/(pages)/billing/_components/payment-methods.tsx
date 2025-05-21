"use client";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@components/ui";
import { useGetPaymentInfo } from "../_hooks";
import { Trash2 } from "lucide-react";
import { cn } from "@lib/utils";

const cardBrands = {
  visa: {
    name: "VISA",
    color: "text-blue-600",
  },
  mastercard: {
    name: "MC",
    color: "text-red-600",
  },
  amex: {
    name: "AMEX",
    color: "text-green-600",
  },
  discover: {
    name: "DISC",
    color: "text-orange-600",
  },
};

export function PaymentMethods() {
  const { data: paymentInfo, isLoading } = useGetPaymentInfo();
  const paymentMethods = paymentInfo?.payment_methods || [];

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <Skeleton className="h-8 w-40" />
          </CardTitle>
          <CardDescription>
            <Skeleton className="h-4 w-60" />
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-24 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Methods</CardTitle>
        <CardDescription>Manage your payment methods</CardDescription>
      </CardHeader>
      <CardContent>
        {paymentMethods.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            No payment methods saved
          </p>
        ) : (
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-4 border rounded-md"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-14 bg-slate-100 rounded-md flex items-center justify-center">
                    {Object.keys(cardBrands).includes(method.card.brand) ? (
                      <span
                        className={cn(
                          `${
                            cardBrands[
                              method.card.brand as keyof typeof cardBrands
                            ].color
                          } font-bold text-sm`
                        )}
                      >
                        {
                          cardBrands[
                            method.card.brand as keyof typeof cardBrands
                          ].name
                        }
                      </span>
                    ) : (
                      <span className="text-gray-600 font-bold text-sm">
                        CARD
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{method.card.last4}</p>
                    <p className="text-xs text-muted-foreground">
                      Expires{" "}
                      {method.card.exp_month.toString().padStart(2, "0")}/
                      {method.card.exp_year.toString().slice(-2)}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Trash2 />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">
          Manage Payment Methods
        </Button>
      </CardFooter>
    </Card>
  );
}
