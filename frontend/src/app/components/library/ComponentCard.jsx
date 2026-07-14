import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import FavoriteButton from "./FavoriteButton";
const ComponentCard = ({
  component,
}) => {
  return (
    <Card hover className="flex flex-col">
      <div className="mb-5 flex h-36 items-center justify-center rounded-[var(--radius)] bg-[var(--secondary)]">
        <span className="text-[var(--muted-foreground)]">
          Preview
        </span>
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold">
            {component.name}
          </h3>

          {/* <FavoriteButton/> */}

          <Badge
            variant={
              component.isPremium
                ? "premium"
                : "accent"
            }
          >
            {component.isPremium ? "PRO" : "Free"}
          </Badge>
        </div>

        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          {component.description}
        </p>

        <Badge
          variant="secondary"
          className="mt-4 mb-2 "
        >
          {component.category}
        </Badge>
      </div>

      <Link
        to={`/components/${component.slug}`}
        className="mt-6"
      >
        <Button className="w-full">
          View Details
        </Button>
      </Link>
    </Card>
  );
};

export default ComponentCard;