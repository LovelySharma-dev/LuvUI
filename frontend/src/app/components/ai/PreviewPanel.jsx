import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";

const PreviewPanel = ({
  children,
}) => {
  return (
    <Card title="Live Preview">
      {children ? (
        children
      ) : (
        <EmptyState
          title="No Preview"
          description="Generate a component to see the preview."
        />
      )}
    </Card>
  );
};

export default PreviewPanel;