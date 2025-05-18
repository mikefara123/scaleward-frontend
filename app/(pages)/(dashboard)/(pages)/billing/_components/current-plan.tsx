"use client";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@components/ui";
import { useGetPaymentInfo, useCancelSubscription } from "../_hooks";
import { CircleAlert } from "lucide-react";
import { format } from "date-fns";
import { routes } from "@constants/routes";
import { useRouter } from "next/navigation";

export function CurrentPlan() {
  const router = useRouter();
  const { data: paymentInfo, isLoading } = useGetPaymentInfo();
  const { mutate: cancelSubscription, isPending: isCancelling } =
    useCancelSubscription();
  const currentSubscription = paymentInfo?.current_subscription;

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

  if (!currentSubscription) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Active Subscription</CardTitle>
          <CardDescription>
            You don&apos;t have an active subscription at the moment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Explore our packages to find the perfect fit for your needs.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => router.push(routes.pricing)}>
            View Packages
          </Button>
        </CardFooter>
      </Card>
    );
  }

  const packageData = currentSubscription.package;
  const nextPaymentDate = currentSubscription.next_payment
    ? format(currentSubscription.next_payment, "MMMM dd, yyyy")
    : "N/A";

  const getStatusVariant = (
    status: string
  ): "destructive" | "secondary" | "default" | "outline" => {
    if (status === "active" || status === "trialing") {
      return "default";
    } else if (
      status === "past_due" ||
      status === "unpaid" ||
      status === "incomplete_expired"
    ) {
      return "destructive";
    } else if (
      status === "canceled" ||
      status === "paused" ||
      status === "incomplete"
    ) {
      return "secondary";
    }
    return "secondary";
  };

  const handleCancelSubscription = () => {
    if (!currentSubscription) return;

    cancelSubscription({
      subscription_id: currentSubscription.subscription_id,
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>{packageData.name} Plan</CardTitle>
          <CardDescription>
            <span className="capitalize">{packageData.package_type}</span>{" "}
            package
          </CardDescription>
        </div>
        <Badge variant={getStatusVariant(currentSubscription.status)}>
          {currentSubscription.status}
        </Badge>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 flex flex-col gap-4">
              <p className="text-sm">{packageData.description}</p>
              {packageData.features.length > 0 && (
                <ul className="list-disc pl-5 space-y-1">
                  {packageData.features.map((feature, index) => (
                    <li key={index} className="text-sm">
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Pricing
              </p>
              {packageData.prices.length > 0 ? (
                <p className="text-lg font-bold">
                  {packageData.prices[0].currency.toUpperCase()}{" "}
                  {packageData.prices[0].amount} /{" "}
                  {packageData.prices[0].recurring_interval}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No pricing information available
                </p>
              )}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground flex items-center">
              <CircleAlert className="size-4 mr-2" />
              Next Payment: {nextPaymentDate}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        {!currentSubscription.cancel_at_period_end ? (
          <Button
            variant="destructive"
            disabled={isCancelling}
            onClick={handleCancelSubscription}
          >
            {isCancelling ? "Cancelling..." : "Cancel Subscription"}
          </Button>
        ) : (
          <p className="text-sm text-muted-foreground">
            Subscription is already scheduled for cancellation
          </p>
        )}
      </CardFooter>
    </Card>
  );
}
