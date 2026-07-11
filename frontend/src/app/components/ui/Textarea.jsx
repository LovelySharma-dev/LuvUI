import React, { forwardRef } from "react";

const Textarea = forwardRef(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="text-sm font-medium text-[var(--foreground)]">
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          className={`
            w-full
            min-h-32
            resize-y
            rounded-[var(--radius)]
            border
            border-[var(--border)]
            bg-[var(--input-background)]
            px-4
            py-3
            text-[var(--foreground)]
            placeholder:text-[var(--muted-foreground)]
            outline-none
            transition-all
            duration-200
            focus:border-[var(--border-focus)]
            focus:ring-2
            focus:ring-[var(--ring)]
            ${error ? "border-[var(--destructive)]" : ""}
            ${className}
          `}
          {...props}
        />

        {error && (
          <p className="text-sm text-[var(--destructive)]">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;