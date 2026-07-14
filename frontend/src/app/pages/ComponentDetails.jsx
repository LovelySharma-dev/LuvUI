import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Eye, Code2, Info } from "lucide-react";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import {
  copyCode,
  downloadCode,
  createFileName,
} from "../../utils/codeUtils";
import Breadcrumb from "../components/ui/Breadcrumb";
import Tabs from "../components/ui/Tabs";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Spinner from "../components/ui/Spinner";
import ComponentPreview from "../components/library/ComponentPreview";
import ComponentCode from "../components/library/ComponentCode";
import ComponentProps from "../components/library/ComponentProps";
import ComponentActions from "../components/library/ComponentActions";
import RelatedComponents from "../components/library/RelatedComponents";
import EmptyState from "../components/ui/EmptyState";

import { getComponentBySlug } from "../../services/component";

const ComponentDetails = () => {
  const { slug } = useParams();

  const [component, setComponent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComponent = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await getComponentBySlug(slug);
        setComponent(res.data.data);
      } catch (err) {
        console.error(err);
        setError("Component not found");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchComponent();
    }
  }, [slug]);

  const tabs = useMemo(() => {
    if (!component) return [];

    return [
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
  }, [component]);

  if (loading) {
    return (
      <PageContainer className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </PageContainer>
    );
  }

  if (error || !component) {
    return (
      <PageContainer className="py-8">
        <EmptyState
          title="Component not found"
          description="The requested component doesn't exist."
        />
      </PageContainer>
    );
  }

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

      <PageHeader
        title={component.name}
        description={component.description}
      />

      <div className="flex flex-wrap items-center gap-3">
        <Badge variant={component.isPremium ? "premium" : "accent"}>
          {component.isPremium ? "PRO" : "Free"}
        </Badge>

        <Badge variant="secondary">{component.category}</Badge>

        <ComponentActions
  component={component}
  onCopy={() => copyCode(component.npmImport)}
  onDownload={() =>
    downloadCode(
      component.npmImport ?? "",
      `${createFileName(component.name)}.txt`
    )
  }
/>
      </div>

      <Tabs items={tabs} />

      {component.category && (
  <Card title="Related Components">
    <RelatedComponents
      category={component.category}
      currentSlug={component.slug}
    />
  </Card>
)}
    </PageContainer>
  );
};

export default ComponentDetails;