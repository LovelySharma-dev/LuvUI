import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

const payments = [
  {
    id: "#PAY-1001",
    date: "Jul 10, 2026",
    amount: "$10.00",
    credits: 100,
    status: "Completed",
  },
  {
    id: "#PAY-1002",
    date: "Jun 28, 2026",
    amount: "$25.00",
    credits: 300,
    status: "Completed",
  },
];

const PaymentHistory = () => {
  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="Payment History"
        description="View your credit purchases and payment history."
      />

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-[var(--border)]">
              <tr>
                <th className="py-3">Payment ID</th>
                <th>Date</th>
                <th>Credits</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-b border-[var(--border)]"
                >
                  <td className="py-4">{payment.id}</td>
                  <td>{payment.date}</td>
                  <td>{payment.credits}</td>
                  <td>{payment.amount}</td>
                  <td>
                    <Badge variant="success">
                      {payment.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageContainer>
  );
};

export default PaymentHistory;