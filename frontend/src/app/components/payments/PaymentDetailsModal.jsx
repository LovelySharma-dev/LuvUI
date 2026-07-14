import Modal from "../ui/Modal";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { PLANS } from "../../../data/plans";

const PaymentDetailsModal = ({
  open,
  payment,
  onClose,
  onDownload,
}) => {
  if (!payment) return null;

  const {
    planId,
    amount,
    credits,
    status,
    orderId,
    paymentId,
    paymentMethod,
    createdAt,
    currency = "INR",
  } = payment;

  const plan = PLANS[planId];

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(amount);

  const formattedDate = new Date(createdAt).toLocaleString();

  const badgeVariant = {
    created: "secondary",
    pending: "warning",
    paid: "success",
    failed: "destructive",
    cancelled: "secondary",
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Payment Details"
      footer={ status === "paid" &&
        (<Button
          
          onClick={() => onDownload?.(payment)}
        >
          Download Invoice
        </Button>)
      }
    >
      <div className="space-y-4">

        <div>
          <strong>Plan:</strong> {plan?.name ?? "Unknown Plan"}
        </div>

        <div>
          <strong>Amount:</strong> {formattedAmount}
        </div>

        <div>
          <strong>Credits:</strong> {credits}
        </div>

        <div>
          <strong>Status:</strong>{" "}
          <Badge variant={badgeVariant[status] ?? "secondary"}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>

        <div>
          <strong>Order ID:</strong> {orderId}
        </div>

        <div>
          <strong>Payment ID:</strong> {paymentId ?? "Pending"}
        </div>

        <div>
          <strong>Payment Method:</strong> {paymentMethod ?? "Not Available"}
        </div>

        <div>
          <strong>Created:</strong> {formattedDate}
        </div>

      </div>
    </Modal>
  );
};

export default PaymentDetailsModal;