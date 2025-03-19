import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";
import { PackageItemProps } from "../types";

type Props = PackageItemProps & {
  onCheckout: () => void;
};
const PackageItem = ({
  name,
  price,
  description,
  features,
  popular,
  period = "month",
  onCheckout,
}: Props) => {
  return (
    <Card
      className={`flex flex-col ${
        popular ? "border-primary shadow-lg relative" : ""
      }`}
    >
      {popular && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
          Most Popular
        </div>
      )}
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <div className="mt-4 flex items-baseline">
          <span className="text-3xl font-bold tracking-tight">{price}</span>
          <span className="ml-1 text-sm font-medium text-muted-foreground">
            /{period}
          </span>
        </div>
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="h-5 w-5 text-primary flex-shrink-0 mr-2" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          variant={popular ? "default" : "outline"}
          onClick={onCheckout}
        >
          Get Started
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PackageItem;
