import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import EmptyState from "../components/ui/EmptyState";
import { Sparkles } from "lucide-react";

const AIStudio = () => {
  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="AI Studio"
        description="Generate beautiful UI components with AI."
      />

      <EmptyState
        icon={<Sparkles size={40} />}
        title="Start your first generation"
        description="Describe the component you want to create and let AI generate it."
      />
    </PageContainer>
  );
};

export default AIStudio;