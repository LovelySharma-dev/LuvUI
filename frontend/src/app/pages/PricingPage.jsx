import { PLANS } from "../../data/plans.js";
import PricingCard from "../components/pricing/PricingCard";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import { createOrder } from "../../services/payment";
const PricingPage = () => {
  const handlePurchase = async (planId) => {
    try {
      const res = await createOrder(planId);

      console.log(res.data.order);

      // Razorpay checkout will go here
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <PageContainer className="space-y-10">
      <PageHeader
        title="Pricing"
        description="Buy credits whenever you need them."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {Object.entries(PLANS).map(([planId, plan]) => (
          <PricingCard
            key={planId}
            planId={planId}
            name={plan.name}
            price={`₹${plan.amount}`}
            credits={`${plan.credits} Credits`}
            features={plan.features}
            popular={plan.popular}
            onSelect={handlePurchase}
          />
        ))}
      </div>
    </PageContainer>
  );
};

export default PricingPage;
