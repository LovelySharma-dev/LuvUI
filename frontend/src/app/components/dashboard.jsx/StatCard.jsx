import Card from "../ui/Card";

const StatCard = ({
  title,
  value,
  icon,
  subtitle,
}) => {
  return (
    <Card hover>
      <div className="flex items-start justify-between">
        <div>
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
          <div className="text-[var(--primary)]">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;