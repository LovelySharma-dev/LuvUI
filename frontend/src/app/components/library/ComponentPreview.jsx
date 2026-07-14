import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";

const ComponentPreview = ({ component }) => {
  return (
    <Card>
      {component.previewImage ? (
        <img
          src={component.previewImage}
          alt={component.name}
          className="w-full rounded-[var(--radius)]"
        />
      ) : (
        <EmptyState
          title="Preview unavailable"
          description="No preview has been uploaded."
        />
      )}
    </Card>
  );
};

export default ComponentPreview;