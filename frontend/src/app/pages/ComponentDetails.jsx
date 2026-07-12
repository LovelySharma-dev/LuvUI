import { useParams } from "react-router-dom";
import { Eye, Code2, Info } from "lucide-react";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";

import Breadcrumb from "../components/ui/Breadcrumb";
import Tabs from "../components/ui/Tabs";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import ComponentPreview from "../components/library/ComponentPreview";
import ComponentCode from "../components/library/ComponentCode";
import ComponentProps from "../components/library/ComponentProps";
import ComponentActions from "../components/library/ComponentActions";
import RelatedComponents from "../components/library/RelatedComponents";
import EmptyState from "../components/ui/EmptyState";
import { components } from "../../data/components";

const ComponentDetails = () => {
  const { slug } = useParams();

  const component = components.find((item) => item.slug === slug);

  if (!component) {
    return (
      <PageContainer className="py-8">
        <EmptyState
          title="Component not found"
          description="The requested component doesn't exist."
        />
      </PageContainer>
    );
  }

  const tabs = [
    {
      value: "preview",
      label: "Preview",
      icon: <Eye size={16} />,
      content: <ComponentPreview component={component} />,
    },
    {
      value: "code",
      label: "Code",
      icon: <Code2 size={16} />,
      content: <ComponentCode component={component} />,
    },
    {
      value: "props",
      label: "Props",
      icon: <Info size={16} />,
      content: <ComponentProps component={component} />,
    },
  ];
  return (
    <PageContainer className="space-y-8 py-8">
      <Breadcrumb
        items={[
          {
            label: "Components",
            href: "/components",
          },
          {
            label: component.name,
          },
        ]}
      />

      <PageHeader title={component.name} description={component.description} />

      <div className="flex flex-wrap items-center gap-3">
        <Badge variant={component.premium ? "premium" : "accent"}>
          {component.premium ? "PRO" : "Free"}
        </Badge>

        <Badge variant="secondary">{component.category}</Badge>

        <ComponentActions
          component={component}
          onCopy={() => {}}
          onDownload={() => {}}
        />
      </div>
      <Tabs items={tabs} />

      <Card title="Related Components">
        <RelatedComponents
          category={component.category}
          currentSlug={component.slug}
        />
      </Card>
    </PageContainer>
  );
};

export default ComponentDetails;
