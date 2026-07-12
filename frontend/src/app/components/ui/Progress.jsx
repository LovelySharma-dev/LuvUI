import clsx from "clsx";

const variants = {
  primary: "bg-[var(--primary)]",
  warning: "bg-[var(--warning,#f59e0b)]",
  success: "bg-[var(--success,#22c55e)]",
  destructive: "bg-[var(--destructive,#ef4444)]",
};

const Progress = ({
  value = 0,
  max = 100,
  variant = "primary",
  className = "",
}) => {
  const percentage =
    max > 0
      ? Math.min(Math.max((value / max) * 100, 0), 100)
      : 0;

  return (
    <div
      className={clsx(
        "h-2 w-full overflow-hidden rounded-full bg-[var(--muted)]",
        className
      )}
    >
      <div
        className={clsx(
          "h-full rounded-full transition-[width] duration-300",
          variants[variant]
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default Progress;