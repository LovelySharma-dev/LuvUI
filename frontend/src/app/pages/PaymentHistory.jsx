import { useState, useEffect } from "react";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import EmptyState from "../components/ui/EmptyState";
import PaymentCard from "../components/payments/PaymentCard";
import PaymentDetailsModal from "../components/payments/PaymentDetailsModal";

import Spinner from "../components/ui/Spinner";
import { getPaymentHistory } from "../../services/payment";
const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
const [loading, setLoading] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState(null);
  useEffect(() => {
  const fetchPayments = async () => {
    try {
      const res = await getPaymentHistory();

      setPayments(res.data.payments ?? []);
    } catch (error) {
      console.error("Failed to load payments:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchPayments();
}, []);

  const handleView = (payment) => {
    setSelectedPayment(payment);
  };

  const handleClose = () => {
    setSelectedPayment(null);
  };

  const handleDownload = (payment) => {
    // TODO: Download invoice
    console.log("Download invoice:", payment);
  };
if (loading) {
  return (
    <PageContainer className="flex min-h-[60vh] items-center justify-center">
      <Spinner size="lg" />
    </PageContainer>
  );
}
  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="Payment History"
        description="View your credit purchases and payment history."
      />

      {payments.length === 0 ? (
        <EmptyState
          title="No payments yet"
          description="Your payment history will appear here."
        />
      ) : (
        <div className="space-y-6">
          {payments.map((payment) => (
            <PaymentCard
              key={payment._id}
              payment={payment}
              onView={handleView}
onDownload={handleDownload}
            />
          ))}
        </div>
      )}

      <PaymentDetailsModal
        open={!!selectedPayment}
        payment={selectedPayment}
        onClose={handleClose}
        onDownload={handleDownload}
      />
    </PageContainer>
  );
};

export default PaymentHistory;