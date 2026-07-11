import React from "react";

const Card = ({
  children,
  title,
  subtitle,
  footer,
  hover = false,
  className = "",
  ...props
}) => {
  return (
    <div
      className={`
        rounded-[var(--radius-lg)]
        border
        border-[var(--border)]
        bg-[var(--card)]
        text-[var(--card-foreground)]
        shadow-[var(--shadow-sm)]
        transition-all
        duration-200
        ${hover ? "hover:-translate-y-1 hover:shadow-[var(--shadow-md)]" : ""}
        ${className}
      `}
      {...props}
    >
      {(title || subtitle) && (
        <div className="border-b border-[var(--border)] px-6 py-4">
          {title && (
            <h3 className="text-lg font-semibold text-[var(--foreground)]">
              {title}
            </h3>
          )}

          {subtitle && (
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="p-6">
        {children}
      </div>

      {footer && (
        <div className="border-t border-[var(--border)] px-6 py-4">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;