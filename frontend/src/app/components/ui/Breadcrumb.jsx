import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Breadcrumb = ({
  items = [],
}) => {
  return (
    <nav className="flex items-center gap-2 text-sm">
      {items.map((item, index) => {
        const last = index === items.length - 1;

        return (
          <div
            key={index}
            className="flex items-center gap-2"
          >
            {item.href && !last ? (
              <Link
                to={item.href}
                className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-[var(--foreground)]">
                {item.label}
              </span>
            )}

            {!last && (
              <ChevronRight
                size={16}
                className="text-[var(--muted-foreground)]"
              />
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;