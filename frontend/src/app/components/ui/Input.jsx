import React, { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      label,
      error,
      icon,
      className = "",
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="block text-sm font-medium text-[var(--foreground)]">
            {label}
          </label>
        )}

        <div className="relative">
          {icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">
              {icon}
            </span>
          )}

          <input
            ref={ref}
            className={`
              w-full
              rounded-[var(--radius)]
              border
              border-[var(--border)]
              bg-[var(--input-background)]
              px-4
              py-2.5
              text-[var(--foreground)]
              placeholder:text-[var(--muted-foreground)]
              outline-none
              transition-all
              duration-200
              focus:border-[var(--border-focus)]
              focus:ring-2
              focus:ring-[var(--ring)]
              disabled:opacity-50
              disabled:cursor-not-allowed
              ${icon ? "pl-10" : ""}
              ${error ? "border-[var(--destructive)]" : ""}
              ${className}
            `}
            {...props}
          />
        </div>

        {error && (
          <p className="text-sm text-[var(--destructive)]">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;