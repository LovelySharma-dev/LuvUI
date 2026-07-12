import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import Card from "../components/ui/Card";

const AdminPanel = () => {
  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="Admin Panel"
        description="Manage users, credits and platform settings."
      />

      <Card>
        <p>Admin dashboard coming soon.</p>
      </Card>
    </PageContainer>
  );
};

export default AdminPanel;