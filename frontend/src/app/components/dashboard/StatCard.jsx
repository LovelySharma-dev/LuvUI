import Card from "../ui/Card";

const StatCard = ({
  title,
  value,
  icon,
  subtitle,
  onClick,
  className = "",
}) => {
  return (
    <Card hover onClick={onClick} className={className}>
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-sm text-[var(--muted-foreground)]">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              {subtitle}
            </p>
          )}
        </div>

        {icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-glow)] text-[var(--primary)]">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;