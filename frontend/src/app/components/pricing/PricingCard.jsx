import { Check } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

const PricingCard = ({
  name,
  price,
  credits,
  features,
  popular,
}) => {
  return (
    <Card
      hover
      className={`relative ${
        popular ? "border-2 border-[var(--primary)]" : ""
      }`}
    >
      {popular && (
        <div className="absolute right-4 top-4">
          <Badge>Most Popular</Badge>
        </div>
      )}

      <h2 className="text-2xl font-bold">
        {name}
      </h2>

      <p className="mt-4 text-5xl font-extrabold">
        {price}
      </p>

      <p className="mt-2 text-[var(--muted-foreground)]">
        {credits}
      </p>

      <ul className="mt-8 space-y-4">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-3"
          >
            <Check
              size={18}
              className="text-green-500"
            />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        className="mt-8 w-full"
        variant={popular ? "premium" : "secondary"}
      >
        {name === "Free"
          ? "Get Started"
          : "Choose Plan"}
      </Button>
    </Card>
  );
};

export default PricingCard;