import { useParams } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";

const ComponentDetails = () => {
  const { slug } = useParams();

  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title={slug}
        description="Preview, customize and copy this component."
      />
    </PageContainer>
  );
};

export default ComponentDetails;