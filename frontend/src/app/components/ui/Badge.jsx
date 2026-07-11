import React from "react";

const Badge = ({
  children,
  variant = "default",
  className = "",
  ...props
}) => {
  const variants = {
    default: `
      bg-[var(--secondary)]
      text-[var(--foreground)]
      border border-[var(--border)]
    `,

    primary: `
      bg-[var(--primary-glow)]
      text-[var(--primary-light)]
      border border-[var(--border-focus)]
    `,

    accent: `
      bg-[var(--accent-muted)]
      text-[var(--accent)]
      border border-[var(--accent-border)]
    `,

    success: `
      bg-[var(--success-muted)]
      text-[var(--success)]
    `,

    warning: `
      bg-[var(--warning-muted)]
      text-[var(--warning)]
    `,

    destructive: `
      bg-[var(--destructive-muted)]
      text-[var(--destructive)]
    `,

    premium: `
      bg-[var(--premium-muted)]
      text-[var(--premium)]
    `,
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        transition-all
        duration-200
        ${variants[variant] || variants.default}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;