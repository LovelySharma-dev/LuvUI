import { PLANS } from "../../../data/plans";

import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const PaymentCard = ({
  payment,
  onView,
  onDownload,
}) => {
  if (!payment) return null;

  const {
    planId,
    amount = 0,
    credits = 0,
    status = "created",
    createdAt,
    currency = "INR",
  } = payment;

  const plan = PLANS[planId];

  const formattedDate = new Date(createdAt).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(amount);

  const badgeVariant = {
    created: "secondary",
    pending: "warning",
    paid: "success",
    failed: "destructive",
    cancelled: "secondary",
  };

  const statusLabel =
    status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <Card hover>
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">
            {plan?.name ?? "Unknown Plan"}
          </h3>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {formattedAmount}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge
            variant={badgeVariant[status] ?? "secondary"}
          >
            {statusLabel}
          </Badge>

          <Badge variant="accent">
            {credits} Credits
          </Badge>

          <span className="text-sm text-[var(--muted-foreground)]">
            {formattedDate}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            size="sm"
            onClick={() => onView?.(payment)}
          >
            View
          </Button>

          <Button
            size="sm"
            variant="secondary"
            disabled={status !== "paid"}
            onClick={() => onDownload?.(payment)}
          >
            Invoice
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PaymentCard;