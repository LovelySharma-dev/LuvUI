import { Coins } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Progress from "../ui/Progress";

const CreditCard = ({
  credits = 0,
  maxCredits = 100,
  resetDate,
  loading = false,
  buttonText = "Buy Credits",
  onUpgrade,
}) => {
  const navigate = useNavigate();

  const remainingPercentage =
    maxCredits > 0
      ? Math.min((credits / maxCredits) * 100, 100)
      : 0;

  const isLowCredits = remainingPercentage <= 20;

  const handleUpgrade = () => {
    if (onUpgrade) {
      onUpgrade();
      return;
    }

    navigate("/dashboard/payments");
  };

  return (
    <Card hover>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--muted-foreground)]">
            Available Credits
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {credits}
          </h2>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {credits} / {maxCredits} credits remaining
          </p>

          {resetDate && (
            <p className="mt-2 text-xs text-[var(--muted-foreground)]">
              Resets on {resetDate}
            </p>
          )}
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-glow)] text-[var(--primary)]">
          <Coins size={24} />
        </div>
      </div>

      <Progress
        className="mt-6"
        value={credits}
        max={maxCredits}
        variant={isLowCredits ? "warning" : "primary"}
      />

      <div className="mt-6 flex justify-end">
        <Button
          variant="premium"
          loading={loading}
          onClick={handleUpgrade}
        >
          {buttonText}
        </Button>
      </div>
    </Card>
  );
};

export default CreditCard;