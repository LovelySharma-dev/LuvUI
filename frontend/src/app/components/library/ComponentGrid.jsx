import ComponentCard from "./ComponentCard";
import EmptyState from "../ui/EmptyState";

const ComponentGrid = ({
  components = [],
}) => {
  if (components.length === 0) {
    return (
      <EmptyState
        title="No components found"
        description="Try changing your search or filters."
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {components.map((component) => (
        <ComponentCard
          key={component.id}
          component={component}
        />
      ))}
    </div>
  );
};

export default ComponentGrid;