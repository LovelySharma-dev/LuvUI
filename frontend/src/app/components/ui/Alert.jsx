import {
  AlertCircle,
  CheckCircle2,
  Info,
  TriangleAlert,
} from "lucide-react";
import clsx from "clsx";

const variants = {
  info: {
    icon: <Info size={18} />,
    className: `
      border-[var(--accent-border)]
      bg-[var(--accent-muted)]
      text-[var(--accent)]
    `,
  },

  success: {
    icon: <CheckCircle2 size={18} />,
    className: `
      border-[color:var(--success)]
      bg-[var(--success-muted)]
      text-[var(--success)]
    `,
  },

  warning: {
    icon: <TriangleAlert size={18} />,
    className: `
      border-[color:var(--warning)]
      bg-[var(--warning-muted)]
      text-[var(--warning)]
    `,
  },

  destructive: {
    icon: <AlertCircle size={18} />,
    className: `
      border-[color:var(--destructive)]
      bg-[var(--destructive-muted)]
      text-[var(--destructive)]
    `,
  },
};

const Alert = ({
  variant = "info",
  title,
  children,
}) => {
  const config = variants[variant];

  return (
    <div
      className={clsx(
        "flex gap-3 rounded-xl border p-4",
        config.className
      )}
    >
      {config.icon}

      <div>
        {title && (
          <h3 className="font-semibold">
            {title}
          </h3>
        )}

        <div className="text-sm opacity-90">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Alert;