import ComponentCard from "./ComponentCard";
import { components } from "../../../data/components";

const RelatedComponents = ({
  category,
  currentSlug,
}) => {
  const related = components
    .filter(
      (component) =>
        component.category === category &&
        component.slug !== currentSlug
    )
    .slice(0, 3);

  if (related.length === 0) {
    return (
      <p className="text-[var(--muted-foreground)]">
        No related components found.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {related.map((component) => (
        <ComponentCard
          key={component.id}
          component={component}
        />
      ))}
    </div>
  );
};

export default RelatedComponents;