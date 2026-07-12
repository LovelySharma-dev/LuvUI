import Button from "./Button";

const EmptyState = ({
  icon,
  title,
  description,
  action,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] p-10 text-center ${className}`}
    >
      {icon && (
        <div className="mb-4 text-[var(--primary)]">
          {icon}
        </div>
      )}

      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      {description && (
        <p className="mt-2 max-w-md text-[var(--muted-foreground)]">
          {description}
        </p>
      )}

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;