import { PLANS } from "../../data/plans.js";
import PricingCard from "../components/pricing/PricingCard";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";

const PricingPage = () => {
  return (
    <PageContainer className="space-y-10">
      <PageHeader
        title="Pricing"
        description="Buy credits whenever you need them."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {Object.values(PLANS).map((plan) => (
          <PricingCard
            key={plan.id}
            name={plan.name}
            price={`₹${plan.amount}`}
            credits={`${plan.credits} Credits`}
            features={plan.features}
            popular={plan.popular}
          />
        ))}
      </div>
    </PageContainer>
  );
};

export default PricingPage;